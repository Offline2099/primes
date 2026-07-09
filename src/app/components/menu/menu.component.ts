import { Component, output } from '@angular/core';
import { Mode } from '../../constants/mode.enum';

interface MenuOption {
  mode: Mode;
  title: string;
  features: string[];
}

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {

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

  select = output<Mode>();

  selectOption(mode: Mode): void {
    this.select.emit(mode);
  }

}
