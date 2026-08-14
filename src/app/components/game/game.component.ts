import {
  Component, inject, signal, linkedSignal, input, model, computed, effect, output
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Subscription, interval, take, takeWhile } from 'rxjs';
import { Mode } from '../../constants/mode.enum';
import { LevelState } from '../../constants/level-state.enum';
import { LevelData } from '../../types/level-data.interface';
import { NumberBlock } from '../../types/number-block.interface';
import { MultiplierComponent } from '../multiplier/multiplier.component';
import { ObjectivesComponent } from '../objectives/objectives.component';
import { NumberListComponent } from '../number-list/number-list.component';
import { TimerComponent } from '../timer/timer.component';
import { LevelService } from '../../services/level.service';
import { NumberListService } from '../../services/number-list.service';
import { ProgressService } from '../../services/progress.service';
import { LayoutService } from '../../services/layout.service';

const NO_OBJECTIVE = -1;
const ONE_SECOND = 1000;
const TIME_PER_OBJECTIVE_SEC = 10;

@Component({
  selector: 'app-game',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard'
  },
  imports: [
    NgTemplateOutlet,
    MultiplierComponent, ObjectivesComponent, NumberListComponent, TimerComponent
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss'
})
export class GameComponent {

  readonly Mode = Mode;
  readonly LevelState = LevelState;

  private levelService = inject(LevelService);
  private numberListService = inject(NumberListService);
  private progressService = inject(ProgressService);
  private layout = inject(LayoutService);

  mode = input.required<Mode>();
  level = model.required<number>();

  numberList = this.numberListService.generateNumberList();
  isInitialCheck = true;
  levelState = LevelState.running;

  isLastLevel = computed(() => this.levelService.isLastLevel(this.level()));
  levelData = computed(() => this.levelService.getLevelData(this.level()));
  levelObjectives = linkedSignal(() => this.levelService.getLevelObjectives(this.levelData()));
  currentObjectiveIndex = 0;

  operands = linkedSignal(() => this.defaultOperands(this.levelData()));
  activeBlock = signal<NumberBlock | null>(null);

  currentTimeSec = signal(0);
  timer: Subscription | null = null;

  isDesktop = this.layout.isDesktop;

  menu = output<void>();
  victory = output<void>();

  constructor() {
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
      objectives.map(objective => objective.n === producedNumber
        ? { ...objective, isReached: true }
        : objective
      )
    );
  }

  resetObjectives(): void {
    this.levelObjectives.update(objectives =>
      objectives.map(objective => ({ ...objective, isReached: false }))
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
    const totalSeconds = TIME_PER_OBJECTIVE_SEC * levelData.objectives.length;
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
