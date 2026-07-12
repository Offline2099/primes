import { Component } from '@angular/core';
import { Mode } from './constants/mode.enum';
import { MenuComponent } from './components/menu/menu.component';
import { GameComponent } from './components/game/game.component';
import { GameSettings } from './types/game-settings.imterface';

const DEFAULT_LEVEL: number = 1;

@Component({
  selector: 'app-root',
  imports: [MenuComponent, GameComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  isGameActive: boolean = false;
  mode: Mode = Mode.normal;
  level: number = DEFAULT_LEVEL;

  startGame(settings: GameSettings): void {
    this.mode = settings.mode;
    this.level = settings.level;
    this.isGameActive = true;
  }

  showMenu(): void {
    this.isGameActive = false;
  }

}
