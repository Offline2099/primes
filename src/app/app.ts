import { Component } from '@angular/core';
import { Mode } from './constants/mode.enum';
import { GameSettings } from './types/game-settings.imterface';
import { MenuComponent } from './components/menu/menu.component';
import { GameComponent } from './components/game/game.component';
import { OverlayComponent } from './components/overlay/overlay.component';

const DEFAULT_MODE = Mode.normal;
const DEFAULT_LEVEL = 1;

@Component({
  selector: 'app-root',
  host: {
    '[class.game-menu]': '!isGameActive',
    '[class.game-easy]': 'isGameActive && mode === Mode.easy',
    '[class.game-normal]': 'isGameActive && mode === Mode.normal',
    '[class.game-hard]': 'isGameActive && mode === Mode.hard'
  },
  imports: [MenuComponent, GameComponent, OverlayComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  readonly Mode = Mode;

  isGameActive = false;
  isOverlayVisible = false;
  mode = DEFAULT_MODE;
  level = DEFAULT_LEVEL;

  startGame(settings: GameSettings): void {
    this.mode = settings.mode;
    this.level = settings.level;
    this.isGameActive = true;
  }

  showMenu(): void {
    this.isGameActive = false;
  }

  onGameCompletion(): void {
    this.isOverlayVisible = true;
  }

  closeOverlay(): void {
    this.isOverlayVisible = false;
  }

}
