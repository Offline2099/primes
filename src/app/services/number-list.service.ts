import { Service } from '@angular/core';
import { NumberBlock } from '../types/number-block.interface';

@Service()
export class NumberListService {

  unitBlock(): NumberBlock {
    return { n: 1, isLocked: false, isPrime: false };
  }

  generateNumberList(): NumberBlock[] {
    return Array.from({ length: 100 }, (_, index) => ({
      n: index + 1,
      isLocked: index > 1,
      isPrime: this.isPrime(index + 1)
    }));
  }

  isUnlocked(list: NumberBlock[], n: number): boolean {
    if (!this.isOnList(list, n)) return true;
    return !list[n - 1].isLocked;
  }

  unlockNumbers(list: NumberBlock[], numbers: number[]): NumberBlock[] {
    return this.setLockState(list, numbers, false);
  }

  lockNumbers(list: NumberBlock[], numbers: number[]): NumberBlock[] {
    return this.setLockState(list, numbers, true);
  }

  private isOnList(list: NumberBlock[], n: number): boolean {
    return n > 0 && n <= list.length;
  }

  private setLockState(list: NumberBlock[], numbers: number[], state: boolean): NumberBlock[] {
    return list.map((block, index) =>
      numbers.includes(index + 1) ? { ...block, isLocked: state } : block
    );
  }

  private isPrime(n: number): boolean {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

}
