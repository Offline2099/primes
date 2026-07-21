import { Component, input, computed, signal, effect, output, model } from '@angular/core';
import { Subscription, interval, take } from 'rxjs';
import { LEVELS } from '../../constants/levels';
import { LevelState } from '../../constants/level-state.enum';

const ONE_SEC: number = 1000;
const TIME_PER_OBJECTIVE_SEC: number = 10;

@Component({
  selector: 'app-timer',
  host: {
    '[class.timer-low]': 'currentTimeSec() <= 5',
    '[class.game-failure]': 'levelState() === LevelState.failed',
    '[class.game-success]': 'levelState() === LevelState.complete'
  },
  imports: [],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.scss',
})
export class TimerComponent {

  readonly LevelState = LevelState;

  levelState = input.required<LevelState>();
  currentTimeSec = input.required<number>();
  currentTime = computed<string>(() => this.formatTime(this.currentTimeSec()));

  reset = output<void>();

  formatTime(totalSeconds: number): string {
    const minutes: number = Math.floor(totalSeconds / 60);
    const seconds: number = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  onReset(): void {
    this.reset.emit();
  }

}
