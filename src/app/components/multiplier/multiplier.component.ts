import { 
  Component, Signal, WritableSignal, signal, effect,
  input, model, computed, output
} from '@angular/core';
import { Mode } from '../../constants/mode.enum';
import { NumberBlock } from '../../types/number-block.interface';
import { NumberBlockComponent } from '../number-block/number-block.component';
import { LayoutService } from '../../services/layout.service';
import { NumberListService } from '../../services/number-list.service';

@Component({
  selector: 'app-multiplier',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard'
  },
  imports: [NumberBlockComponent],
  templateUrl: './multiplier.component.html',
  styleUrl: './multiplier.component.scss',
})
export class MultiplierComponent {

  readonly Mode = Mode;

  mode = input.required<Mode>();
  operands = model.required<NumberBlock[]>();
  activeBlock = input.required<NumberBlock | null>();
  
  hasOperandsGreaterThanOne = computed<boolean>(() => 
    this.operands().some(operand => operand.n > 1)
  );
  result!: WritableSignal<NumberBlock>;

  frameId: number | null = null;
  isFinePointer: Signal<boolean>;

  calculation = output<number>();
  reset = output<void>();

  constructor(
    private layout: LayoutService,
    private numberListService: NumberListService
  ) {
    this.isFinePointer = this.layout.isFinePointer;
    this.result = signal(this.numberListService.unitBlock());
    effect(() => this.calculateResult(this.operands()));
  }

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
    if (this.frameId != null) cancelAnimationFrame(this.frameId);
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

  calculateResult(operands: NumberBlock[]): void {
    const result: number = operands.reduce((acc, block) => acc * block.n, 1);
    this.calculation.emit(result);
    this.result.set({ n: result, isLocked: false, isPrime: false });
  }

  onOperandClick(index: number): void {
    this.updateOperand(index);
  }

  onReset(): void {
    this.reset.emit();
  }

  ngOnDestroy(): void {
    if (this.frameId != null) cancelAnimationFrame(this.frameId);
  }

}
