import { Component, input } from '@angular/core';
import { NumberBlock } from '../../types/number-block.interface';

@Component({
  selector: 'app-number-block',
  host: {
    '[class.prime]': 'block().isPrime',
    '[class.locked]': 'block().isLocked',
    '[attr.draggable]': 'isDraggable()'
  },
  imports: [],
  templateUrl: './number-block.component.html',
  styleUrl: './number-block.component.scss',
})
export class NumberBlockComponent {

  block = input.required<NumberBlock>();
  isDraggable = input<boolean>(false);
  
}
