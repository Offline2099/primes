import {
  Component, Signal, signal, linkedSignal,
  input, model, computed, effect, output
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Subscription, interval, take, takeWhile } from 'rxjs';
import { Mode } from '../../constants/mode.enum';
import { LevelState } from '../../constants/level-state.enum';
import { LevelData } from '../../types/level-data.interface';
import { LevelObjective } from '../../types/level-objective.interface';
import { NumberBlock } from '../../types/number-block.interface';
import { MultiplierComponent } from '../multiplier/multiplier.component';
import { ObjectivesComponent } from '../objectives/objectives.component';
import { NumberListComponent } from '../number-list/number-list.component';
import { TimerComponent } from '../timer/timer.component';
import { LevelService } from '../../services/level.service';
import { NumberListService } from '../../services/number-list.service';
import { ProgressService } from '../../services/progress.service';
import { LayoutService } from '../../services/layout.service';

const NO_OBJECTIVE: number = -1;
const ONE_SECOND: number = 1000;
const TIME_PER_OBJECTIVE_SEC: number = 10;

@Component({
  selector: 'app-game',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard'
  },
  imports: [
    NgClass, NgTemplateOutlet,
    MultiplierComponent, ObjectivesComponent, NumberListComponent, TimerComponent
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {

  readonly Mode = Mode;
  readonly LevelState = LevelState;

  mode = input.required<Mode>();
  level = model.required<number>();

  numberList: NumberBlock[];
  isInitialCheck: boolean = true;
  levelState = LevelState.running;

  isLastLevel = computed<boolean>(() => this.levelService.isLastLevel(this.level()));
  levelData = computed<LevelData | null>(() => this.levelService.getLevelData(this.level()));
  levelObjectives = linkedSignal<LevelObjective[]>(() => 
    this.levelService.getLevelObjectives(this.levelData())
  );
  currentObjectiveIndex: number = 0;

  operands = linkedSignal<NumberBlock[]>(() => this.defaultOperands(this.levelData()));
  activeBlock = signal<NumberBlock | null>(null);

  currentTimeSec= signal<number>(0);
  timer: Subscription | null = null;

  isDesktop: Signal<boolean>;

  menu = output<void>();
  victory = output<void>();

  constructor(
    private levelService: LevelService,
    private numberListService: NumberListService,
    private progressService: ProgressService,
    private layout: LayoutService
  ) {
    this.numberList = this.numberListService.generateNumberList();
    this.isDesktop = this.layout.isDesktop;
    effect(() => { 
      if (this.isInitialCheck) this.loadLevel(this.level());
    });
    effect(() => {
      this.level();
      this.activeBlock.set(null);
    });
    effect(() => this.resetTimer(this.mode(), this.levelData()));
  }

  loadLevel(level: number): void {
    this.isInitialCheck = false;
    if (!this.levelService.levelExists(level) || level === 1) return;
    this.numberList = this.numberListService.unlockNumbers(
      this.numberList,
      this.levelService.unlockedNumbers(level)
    );
  }

  reachObjective(producedNumber: number): void {
    this.levelObjectives.update(objectives =>
      objectives.map(objective =>
        objective.n === producedNumber ? { ...objective, isReached: true } : objective,
      ),
    );
  }

  resetObjectives(): void {
    this.levelObjectives.update(objectives =>
      objectives.map(objective => ({ ...objective, isReached: false })),
    );
  }

  setNextObjectiveIndex(): void {
    if (this.currentObjectiveIndex === NO_OBJECTIVE) return;
    if (this.currentObjectiveIndex < this.levelObjectives().length - 1)
      this.currentObjectiveIndex++;
    else this.currentObjectiveIndex = NO_OBJECTIVE;
  }

  defaultOperands(levelData: LevelData | null): NumberBlock[] {
    if (!levelData) return [];
    return Array.from(
      { length: levelData.numberOfOperands },
      () => this.numberListService.unitBlock()
    );
  }

  onMultiplierReset(): void {
    this.operands.set(this.defaultOperands(this.levelData()));
  }

  onCalculation(producedNumber: number): void {
    if (
      this.levelState !== LevelState.running ||
      this.numberListService.isUnlocked(this.numberList, producedNumber) ||
      this.currentObjectiveIndex === NO_OBJECTIVE ||
      (this.mode() !== Mode.easy &&
        this.levelObjectives()[this.currentObjectiveIndex]?.n !== producedNumber)
    ) return;
    this.numberList = this.numberListService.unlockNumbers(this.numberList, [producedNumber]);
    this.reachObjective(producedNumber);
    this.setNextObjectiveIndex();
    this.updateCompletionStatus();
  }

  updateCompletionStatus(): void {
    if (this.currentObjectiveIndex !== NO_OBJECTIVE) return;
    this.levelState = LevelState.complete;
    if (this.isLastLevel()) this.victory.emit();
    else this.progressService.saveProgress(this.mode(), this.level());
  }

  resetTimer(mode: Mode, levelData: LevelData | null): void {
    if (mode !== Mode.hard || levelData === null) {
      this.timer = null;
      return;
    }
    const totalSeconds: number = TIME_PER_OBJECTIVE_SEC * levelData.objectives.length;
    this.currentTimeSec.set(totalSeconds);
    this.timer?.unsubscribe();
    this.timer = interval(ONE_SECOND)
      .pipe(
        take(totalSeconds),
        takeWhile(() => this.levelState !== LevelState.complete, true)
      )
      .subscribe(() => {
        this.currentTimeSec.update(value => value - 1);
        if (this.currentTimeSec() === 0) this.levelState = LevelState.failed;
      });
  }

  onTimerReset(): void {
    this.numberList = this.numberListService.lockNumbers(
      this.numberList,
      this.levelData()?.objectives || []
    );
    this.resetObjectives();
    this.onMultiplierReset();
    this.levelState = LevelState.running;
    this.currentObjectiveIndex = 0;
    this.resetTimer(this.mode(), this.levelData());
  }

  nextLevel(): void {
    this.level.update(value => value + 1);
    this.numberList = this.numberListService.unlockNumbers(
      this.numberList,
      this.levelData()?.newPrimes || []
    );
    this.levelState = LevelState.running;
    this.currentObjectiveIndex = 0;
  }

  toMenu(): void {
    this.menu.emit();
  }

  ngOnDestroy(): void {
    this.timer?.unsubscribe();
  }

}
