import { Component, inject, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Mode } from '../../constants/mode.enum';
import { LEVELS } from '../../constants/levels';
import { MENU_OPTIONS } from '../../constants/menu-options';
import { GameSettings } from '../../types/game-settings.imterface';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-menu',
  imports: [NgClass],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {

  readonly Mode = Mode;
  readonly LEVELS = LEVELS;
  readonly MENU_OPTIONS = MENU_OPTIONS;

  private progressService = inject(ProgressService);

  currentProgress = this.progressService.getProgress();
  select = output<GameSettings>();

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
