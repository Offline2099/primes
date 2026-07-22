import { Injectable } from '@angular/core';
import { LEVELS } from '../constants/levels';
import { LevelData } from '../types/level-data.interface';
import { LevelObjective } from '../types/level-objective.interface';

@Injectable({
  providedIn: 'root',
})
export class LevelService {

  levelExists(level: number): boolean {
    return level > 0 || level <= LEVELS.length;
  }

  isLastLevel(level: number): boolean {
    return level === LEVELS.length;
  }

  getLevelData(level: number): LevelData | null {
    if (!this.levelExists(level)) return null;
    return LEVELS[level - 1];
  }

  getLevelObjectives(data: LevelData | null): LevelObjective[] {
    if (!data) return [];
    return data.objectives.map(objective => ({ n: objective, isReached: false }));
  }

  unlockedNumbers(level: number): number[] {
    return LEVELS.reduce((acc, data, index) => {
      if (index < level - 1) acc.push(...data.objectives);
      if (index < level) acc.push(...data.newPrimes);
      return acc;
    }, [] as number[]);
  }

}