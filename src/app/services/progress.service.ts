import { Injectable } from '@angular/core';
import { Mode } from '../constants/mode.enum';

const PROGRESS_KEY: string = 'progress';

@Injectable({
  providedIn: 'root',
})
export class ProgressService {

  private defaultProgress(): Record<Mode, number> {
    return Object.values(Mode).filter(Number).reduce((acc, el) => {
      acc[el as Mode] = 0;
      return acc;
    }, {} as Record<Mode, number>);
  }

  getProgress(): Record<Mode, number> {
    const data: string | null = localStorage.getItem(PROGRESS_KEY);
    if (!data) return this.defaultProgress();
    return JSON.parse(data);
  }
  
  saveProgress(mode: Mode, value: number): void {
    const data: Record<Mode, number> = this.getProgress();
    if (value > data[mode]) data[mode] = value;
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  }

}