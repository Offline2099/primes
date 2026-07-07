import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';
import { Level } from '../../types/level.interface';

const ONE: NumberBlock = {
  n: 1,
  isLocked: false,
  isPrime: false
};

@Component({
  selector: 'app-multiplier',
  imports: [NumberBlockComponent],
  templateUrl: './multiplier.component.html',
  styleUrl: './multiplier.component.scss',
})
export class MultiplierComponent {

  levelData = input.required<Level>();
  dragged = input.required<NumberBlock | null>();

  operands = linkedSignal<(NumberBlock)[]>(() =>
    Array.from({ length: this.levelData().numberOfOperands }, () => ({ ...ONE }))
  );
  result = computed<NumberBlock>(() => this.calculateResult(this.operands()));

  calculation = output<number>();

  onDragOver(e: Event): void {
    e.preventDefault();
  }

  onDrop(index: number): void {
    if (!this.dragged() || !this.dragged()!.isPrime) return;
    this.operands.update((array) => {
      const next = [...array];
      next[index] = this.dragged() || { ...ONE };
      return next;
    });
  }

  calculateResult(operands: (NumberBlock)[]): NumberBlock {
    const result: number = operands.reduce((acc, block) => acc * block.n, 1);
    this.calculation.emit(result);
    return {
      n: result,
      isLocked: false,
      isPrime: false
    };
  }

}
