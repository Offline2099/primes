import { Component } from '@angular/core';
import { Mode } from './constants/mode.enum';
import { MenuComponent } from './components/menu/menu.component';
import { GameComponent } from './components/game/game.component';

@Component({
  selector: 'app-root',
  imports: [MenuComponent, GameComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  isGameActive: boolean = false;
  mode: Mode = Mode.normal;

  startGame(mode: Mode): void {
    this.mode = mode;
    this.isGameActive = true;
  }

  showMenu(): void {
    this.isGameActive = false;
  }

}
