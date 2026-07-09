import { Component, input, computed, signal, effect, output } from '@angular/core';
import { Subscription, interval, take } from 'rxjs';
import { LEVELS } from '../../constants/levels';

const TIME_PER_OBJECTIVE_SEC: number = 10;

@Component({
  selector: 'app-timer',
  imports: [],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.scss',
})
export class TimerComponent {

  level = input.required<number>();
  isLevelComplete = input.required<boolean>();
  currentTimeSec = signal<number>(0);
  currentTime = computed<string>(() => this.formatTime(this.currentTimeSec()));

  countdown: Subscription | null = null;

  reset = output<void>();
  expire = output<void>();

  constructor() {
    effect(() => this.resetTimer(this.level()));
  }

  resetTimer(level: number): void {
    const totalSeconds: number = 
      TIME_PER_OBJECTIVE_SEC * LEVELS[level - 1].objectives.length;
    this.currentTimeSec.set(totalSeconds);
    this.countdown?.unsubscribe();
    this.countdown = interval(1000)
      .pipe(take(totalSeconds))
      .subscribe(() => {
        if (this.isLevelComplete()) return;
        this.currentTimeSec.update(value => value - 1);
        if (this.currentTimeSec() === 0) this.expire.emit();
      });
  }

  formatTime(totalSeconds: number): string {
    const minutes: number = Math.floor(totalSeconds / 60);
    const seconds: number = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  onReset(): void {
    this.reset.emit();
    this.resetTimer(this.level());
  }

  ngOnDestroy(): void {
    this.countdown?.unsubscribe();
  }

}
