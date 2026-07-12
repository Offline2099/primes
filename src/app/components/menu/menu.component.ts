import { Component, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Mode } from '../../constants/mode.enum';
import { LEVELS } from '../../constants/levels';
import { GameSettings } from '../../types/game-settings.imterface';
import { ProgressService } from '../../services/progress.service';

interface MenuOption {
  mode: Mode;
  title: string;
  features: string[];
}

@Component({
  selector: 'app-menu',
  imports: [NgClass],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {

  readonly LEVELS = LEVELS;

  readonly options: MenuOption[] = [
    {
      mode: Mode.easy,
      title: 'Easy',
      features: [
        'The objectives can be completed in any order.',
        'There are no time limits.'
      ]
    },
    {
      mode: Mode.normal,
      title: 'Normal',
      features: [
        'The objectives must be completed in the order they appear.',
        'There are no time limits.'
      ]
    },
    {
      mode: Mode.hard,
      title: 'Hard',
      features: [
        'The objectives must be completed in the order they appear.',
        'Each level must be finished before the timer runs out.'
      ]
    }
  ];

  currentProgress: Record<Mode, number>;

  select = output<GameSettings>();

  constructor(private progressService: ProgressService) {
    this.currentProgress = this.progressService.getProgress();
  }

  continueGame(mode: Mode): void {
    this.selectOption({ mode, level: this.currentProgress[mode] + 1 });
  }

  playLevel(mode: Mode, level: number): void {
    this.selectOption({ mode, level });
  }

  selectOption(settings: GameSettings): void {
    this.select.emit(settings);
  }

}
