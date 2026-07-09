import { Injectable } from '@angular/core';
import { NumberBlock } from '../types/number-block.interface';

@Injectable({
  providedIn: 'root',
})
export class NumberListService {

  generateNumberList(): NumberBlock[] {
    return Array.from({ length: 100 }, (_, index) => ({
      n: index + 1,
      isLocked: index > 1,
      isPrime: this.isPrime(index + 1)
    }));
  }

  isUnlocked(list: NumberBlock[], n: number): boolean {
    return n > 0 && n < list.length && !list[n - 1].isLocked;
  }

  unlockNumbers(list: NumberBlock[], numbers: number[]): NumberBlock[] {
    return list.map((block, index) =>
      numbers.includes(index + 1) ? { ...block, isLocked: false } : block
    );
  }

  lockNumbers(list: NumberBlock[], numbers: number[]): NumberBlock[] {
    return list.map((block, index) =>
      numbers.includes(index + 1) ? { ...block, isLocked: true } : block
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
