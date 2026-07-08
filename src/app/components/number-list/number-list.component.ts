import { Component, input, model } from '@angular/core';
import { NgClass } from '@angular/common';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';

@Component({
  selector: 'app-number-list',
  imports: [NgClass, NumberBlockComponent],
  templateUrl: './number-list.component.html',
  styleUrl: './number-list.component.scss',
})
export class NumberListComponent {

  list = input.required<NumberBlock[]>();
  dragged = model.required<NumberBlock | null>();

  onDragStart(block: NumberBlock): void {
    this.dragged.set(block);
  }

  onDragEnd(): void {
    this.dragged.set(null);
  }
  
}
