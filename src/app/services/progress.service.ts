import { Service } from '@angular/core';
import { Mode } from '../constants/mode.enum';

const PROGRESS_KEY = 'progress';
type Progress = Record<Mode, number>;

@Service()
export class ProgressService {

  getProgress(): Progress {
    const data = localStorage.getItem(PROGRESS_KEY);
    if (!data) return this.defaultProgress();
    return JSON.parse(data);
  }

  saveProgress(mode: Mode, value: number): void {
    const progress = this.getProgress();
    if (value > progress[mode]) progress[mode] = value;
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }

  private defaultProgress(): Progress {
    return Object.values(Mode).reduce((acc, mode) => {
      if (typeof mode === 'number') acc[mode as Mode] = 0;
      return acc;
    }, {} as Progress);
  }

}
