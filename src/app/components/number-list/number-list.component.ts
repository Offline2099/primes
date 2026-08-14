import { Component, inject, input, model, effect, untracked } from '@angular/core';
import { NgClass } from '@angular/common';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-number-list',
  imports: [NgClass, NumberBlockComponent],
  templateUrl: './number-list.component.html',
  styleUrl: './number-list.component.scss'
})
export class NumberListComponent {

  private layout = inject(LayoutService);

  list = input.required<NumberBlock[]>();
  activeBlock = model.required<NumberBlock | null>();

  isFinePointer = this.layout.isFinePointer;

  constructor() {
    effect(() => {
      this.isFinePointer();
      untracked(() => {
        if (this.activeBlock()) this.activeBlock.set(null);
      });
    });
  }

  onDragStart(block: NumberBlock): void {
    this.activeBlock.set(block);
  }

  onDragEnd(): void {
    this.activeBlock.set(null);
  }

  onClick(block: NumberBlock): void {
    if (this.isFinePointer() || !block.isPrime) return;
    this.activeBlock.set(block);
  }

}
