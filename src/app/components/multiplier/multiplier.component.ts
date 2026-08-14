import { Component, inject, input, model, computed, linkedSignal, output } from '@angular/core';
import { Mode } from '../../constants/mode.enum';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';
import { NumberListService } from '../../services/number-list.service';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-multiplier',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard'
  },
  imports: [NumberBlockComponent],
  templateUrl: './multiplier.component.html',
  styleUrl: './multiplier.component.scss'
})
export class MultiplierComponent {

  private numberListService = inject(NumberListService);
  private layout = inject(LayoutService);

  readonly Mode = Mode;

  mode = input.required<Mode>();
  operands = model.required<NumberBlock[]>();
  activeBlock = input.required<NumberBlock | null>();

  hasOperandsGreaterThanOne = computed(() => this.operands().some(operand => operand.n > 1));
  result = linkedSignal(() => this.calculateResult(this.operands()));

  frameId: number | null = null;
  isFinePointer = this.layout.isFinePointer;

  calculation = output<number>();
  reset = output<void>();

  onDragOver(e: Event): void {
    if (this.activeBlock()) e.preventDefault();
  }

  onDrop(index: number): void {
    if (this.activeBlock()) this.updateOperand(index, { ...this.activeBlock()! });
  }

  onClick(index: number): void {
    if (!this.isFinePointer() && this.activeBlock())
      this.updateOperand(index, { ...this.activeBlock()! });
  }

  updateOperand(index: number, block?: NumberBlock): void {
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    this.result.set(this.numberListService.unitBlock());
    this.operands()[index] = this.numberListService.unitBlock();
    this.frameId = requestAnimationFrame(() => {
      this.operands.update(array => {
        const next = [...array];
        next[index] = block ? { ...block } : this.numberListService.unitBlock();
        return next;
      });
      this.frameId = null;
    });
  }

  calculateResult(operands: NumberBlock[]): NumberBlock {
    const result = operands.reduce((acc, block) => acc * block.n, 1);
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    this.frameId = requestAnimationFrame(() => {
      this.calculation.emit(result);
      this.frameId = null;
    });
    return { n: result, isLocked: false, isPrime: false };
  }

  onOperandClick(index: number): void {
    this.updateOperand(index);
  }

  onReset(): void {
    this.reset.emit();
  }

  ngOnDestroy(): void {
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
  }

}
