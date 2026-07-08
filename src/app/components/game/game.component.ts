import { Component, computed, linkedSignal, signal } from '@angular/core';
import { Level } from '../../types/level.interface';
import { LevelObjective } from '../../types/level-objective.interface';
import { NumberBlock } from '../../types/number-block.interface';
import { UtilityService } from '../../services/utility.service';
import { LEVELS } from '../../constants/levels';
import { ObjectivesComponent } from '../objectives/objectives.component';
import { MultiplierComponent } from '../multiplier/multiplier.component';
import { NumberListComponent } from '../number-list/number-list.component';

@Component({
  selector: 'app-game',
  imports: [ObjectivesComponent, MultiplierComponent, NumberListComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {

  list: NumberBlock[];

  level = signal<number>(1);
  levelData = computed<Level | null>(() => this.getLevelData(this.level()));
  currentObjectives = linkedSignal<LevelObjective[]>(() =>
    this.getCurrentObjectives(this.levelData()),
  );

  dragged = signal<NumberBlock | null>(null);

  constructor(private utility: UtilityService) {
    this.list = this.generateNumberList();
    //this.loadLevel(10);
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
  }

  nextLevel(): void {
    this.level.update(value => value + 1);
    this.list = this.list.map((block, index) =>
      this.levelData()?.newPrimes.includes(index + 1) ? { ...block, isLocked: false } : { ...block }
    );
  }

  loadLevel(number: number): void {
    if (number < 1 || number > LEVELS.length) return;
    this.level.set(number);
    const unlockedNumbers: number[] = LEVELS.reduce((acc, level, index) => {
      if (index < number - 1) acc.push(...level.objectives);
      if (index < number) acc.push(...level.newPrimes);
      return acc;
    }, [] as number[]);
    this.list = this.list.map((block, index) =>
      unlockedNumbers.includes(index + 1) ? { ...block, isLocked: false } : { ...block }
    );
  }

}
