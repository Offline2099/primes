import { Component, signal, input, computed, linkedSignal, output, viewChild, effect, model } from '@angular/core';
import { NgClass } from '@angular/common';
import { LEVELS } from '../../constants/levels';
import { Mode } from '../../constants/mode.enum';
import { Level } from '../../types/level.interface';
import { LevelObjective } from '../../types/level-objective.interface';
import { NumberBlock } from '../../types/number-block.interface';
import { MultiplierComponent } from '../multiplier/multiplier.component';
import { ObjectivesComponent } from '../objectives/objectives.component';
import { NumberListComponent } from '../number-list/number-list.component';
import { TimerComponent } from '../timer/timer.component';
import { NumberListService } from '../../services/number-list.service';
import { ProgressService } from '../../services/progress.service';

enum LevelState {
  running = 1,
  complete,
  failed
}

const NO_OBJECTIVE: number = -1;

@Component({
  selector: 'app-game',
  imports: [
    NgClass,
    MultiplierComponent, NumberListComponent, ObjectivesComponent, TimerComponent
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {

  readonly Mode = Mode;
  readonly LevelState = LevelState;

  mode = input.required<Mode>();

  numberList: NumberBlock[];
  level = model.required<number>();
  levelData = computed<Level | null>(() => this.getLevelData(this.level()));
  levelObjectives = linkedSignal<LevelObjective[]>(() =>
    this.getLevelObjectives(this.levelData())
  );

  isFirstRun: boolean = true;
  
  levelState = LevelState.running;
  currentObjectiveIndex: number = 0;
  isGameComplete: boolean = false;

  dragged = signal<NumberBlock | null>(null);

  multiplier = viewChild(MultiplierComponent);

  menu = output<void>();

  constructor(
    private numberListService: NumberListService,
    private progressService: ProgressService
  ) {
    this.numberList = this.numberListService.generateNumberList();
    effect(() => {
      const level: number = this.level();
      if (!this.isFirstRun) return;
      this.isFirstRun = false;
      if (level > 1) this.loadLevel(level);
    });
  }

  getLevelData(level: number): Level | null {
    if (level < 1 || level > LEVELS.length) return null;
    return LEVELS[level - 1];
  }

  getLevelObjectives(data: Level | null): LevelObjective[] {
    if (!data) return [];
    return data.objectives.map(objective => ({ n: objective, isReached: false }));
  }

  reachObjective(producedNumber: number): void {
    this.levelObjectives.update(objectives => 
      objectives.map(objective => 
        objective.n === producedNumber ? { ...objective, isReached: true } : objective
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

  onCalculation(producedNumber: number): void {
    if (
      this.levelState !== LevelState.running
      || this.numberListService.isUnlocked(this.numberList, producedNumber)
      || this.currentObjectiveIndex === NO_OBJECTIVE
      || (
        this.mode() !== Mode.easy
        && this.levelObjectives()[this.currentObjectiveIndex]?.n !== producedNumber
      )
    ) return;
    this.numberList = this.numberListService.unlockNumbers(this.numberList, [producedNumber]);
    this.reachObjective(producedNumber);
    this.setNextObjectiveIndex();
    if (this.currentObjectiveIndex === NO_OBJECTIVE) {
      this.levelState = LevelState.complete;
      this.progressService.saveProgress(this.mode(), this.level());
    }
    if (this.level() === LEVELS.length) this.isGameComplete = true;
  }

  onTimerReset(): void {
    this.numberList = 
      this.numberListService.lockNumbers(this.numberList, LEVELS[this.level() - 1].objectives);
    this.resetObjectives();
    this.multiplier()?.onReset();
    this.levelState = LevelState.running;
    this.currentObjectiveIndex = 0;
  }

  onTimerExpiry(): void {
    this.levelState = LevelState.failed;
  }

  nextLevel(): void {
    this.level.update(value => value + 1);
    this.numberList = 
      this.numberListService.unlockNumbers(this.numberList, this.levelData()?.newPrimes || []);
    this.levelState = LevelState.running;
    this.currentObjectiveIndex = 0;
  }

  toMenu(): void {
    this.menu.emit();
  }

  loadLevel(number: number): void {
    if (number < 1 || number > LEVELS.length) return;
    this.level.set(number);
    const unlockedNumbers: number[] = LEVELS.reduce((acc, level, index) => {
      if (index < number - 1) acc.push(...level.objectives);
      if (index < number) acc.push(...level.newPrimes);
      return acc;
    }, [] as number[]);
    this.numberList = this.numberListService.unlockNumbers(this.numberList, unlockedNumbers);
  }

}
