import { Component, computed, linkedSignal, signal } from '@angular/core';
import { NumberBlock } from './types/number-block.interface';
import { Level } from './types/level.interface';
import { LEVELS } from './constants/levels';
import { UtilityService } from './services/utility.service';
import { MultiplierComponent } from './components/multiplier/multiplier.component';
import { NumberListComponent } from './components/number-list/number-list.component';
import { ObjectivesComponent } from './components/objectives/objectives.component';
import { LevelObjective } from './types/level-objective.interface';

@Component({
  selector: 'app-root',
  imports: [ObjectivesComponent, MultiplierComponent, NumberListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  list: NumberBlock[];

  level = signal<number>(1);
  levelData = computed<Level | null>(() => this.getLevelData(this.level()));
  currentObjectives = linkedSignal<LevelObjective[]>(() =>
    this.getCurrentObjectives(this.levelData()),
  );
  isLevelComplete: boolean = false;

  dragged = signal<NumberBlock | null>(null);

  constructor(private utility: UtilityService) {
    this.list = this.generateNumberList();
  }

  generateNumberList(): NumberBlock[] {
    return Array.from({ length: 100 }, (_, index) => ({
      n: index + 1,
      isLocked: index > 1,
      isPrime: this.utility.isPrime(index + 1),
    }));
  }

  getLevelData(level: number): Level | null {
    if (level < 1 || level > LEVELS.length) return null;
    return LEVELS[level - 1];
  }

  getCurrentObjectives(data: Level | null): LevelObjective[] {
    if (!data) return [];
    return data.objectives.map((objective) => ({ n: objective, isReached: false }));
  }

  onCalculation(n: number): void {
    if (n < 1 || n > this.list.length) return;
    this.list = this.list.map((block, index) =>
      index === n - 1 ? { ...block, isLocked: false } : { ...block },
    );
    const completedIndex: number = 
      this.currentObjectives().findIndex(objective => objective.n === n);
    if (completedIndex === -1) return;
    this.currentObjectives.update(array => 
      array.map((objective, index) => 
        index === completedIndex ? { ...objective, isReached: true } : { ...objective }
      )
    );
    if (this.currentObjectives().every(objective =>  objective.isReached)) 
      this.isLevelComplete = true;
  }

  nextLevel(): void {
    this.level.update(value => value + 1);
    this.list = this.list.map((block, index) =>
      this.levelData()?.newPrimes.includes(index + 1) ? { ...block, isLocked: false } : { ...block },
    );
    this.isLevelComplete = false;
  }

}
