import { Component, input, output } from '@angular/core';
import { Mode } from '../../constants/mode.enum';

@Component({
  selector: 'app-overlay',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard'
  },
  imports: [],
  templateUrl: './overlay.component.html',
  styleUrl: './overlay.component.scss',
})
export class OverlayComponent {

  readonly Mode = Mode;
  readonly MODE_NAME: Record<Mode, string> = {
    [Mode.easy]: 'Easy',
    [Mode.normal]: 'Normal',
    [Mode.hard]: 'Hard'
  };

  mode = input.required<Mode>();
  close = output<void>();

  closeOverlay(): void {
    this.close.emit();
  }

}
