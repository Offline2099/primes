import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Level } from '../../types/level.interface';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';

const ONE: NumberBlock = {
  n: 1,
  isLocked: false,
  isPrime: false,
};

@Component({
  selector: 'app-multiplier',
  imports: [NgTemplateOutlet, NumberBlockComponent],
  templateUrl: './multiplier.component.html',
  styleUrl: './multiplier.component.scss',
})
export class MultiplierComponent {

  levelData = input.required<Level>();
  dragged = input.required<NumberBlock | null>();

  operands = linkedSignal<NumberBlock[]>(() =>
    this.defaultOperands(this.levelData().numberOfOperands)
  );
  hasOperands = computed<boolean>(() => this.operands().some(operand => operand.n > 1));
  result = linkedSignal<NumberBlock>(() => this.calculateResult(this.operands()));

  frameId: number | null = null;

  calculation = output<number>();

  defaultOperands(numberOfOperands: number): NumberBlock[] {
    return Array.from({ length: numberOfOperands }, () => ({ ...ONE }));
  }

  onDragOver(e: Event): void {
    if (this.dragged()) e.preventDefault();
  }

  onDrop(index: number): void {
    if (!this.dragged()) return;
    if (this.frameId != null) cancelAnimationFrame(this.frameId);
    const dragged: NumberBlock = { ...this.dragged()! };
    this.updateOperand(index);
    this.result.set({ ...ONE });
    this.frameId = requestAnimationFrame(() => {
     this.updateOperand(index, dragged);
     this.frameId = null;
    });
  }

  updateOperand(index: number, block?: NumberBlock): void {
    this.operands.update(array => {
      const next = [...array];
      next[index] = block ? { ...block } : { ...ONE };
      return next;
    });
  }

  calculateResult(operands: NumberBlock[]): NumberBlock {
    const result: number = operands.reduce((acc, block) => acc * block.n, 1);
    this.calculation.emit(result);
    return {
      n: result,
      isLocked: false,
      isPrime: false,
    };
  }

  onReset(): void {
    this.operands.set(this.defaultOperands(this.levelData().numberOfOperands));
  }

  ngOnDestroy(): void {
    if (this.frameId != null) cancelAnimationFrame(this.frameId);
  }

}
