import { Level } from '../types/level.interface';

export const LEVELS: Level[] = [
  {
    numberOfOperands: 2,
    newPrimes: [1, 2],
    objectives: [4]
  },
  {
    numberOfOperands: 2,
    newPrimes: [3],
    objectives: [6, 9]
  },
  {
    numberOfOperands: 2,
    newPrimes: [5],
    objectives: [10, 15, 25]
  },
  {
    numberOfOperands: 3,
    newPrimes: [],
    objectives: [8, 12, 18, 20, 27, 30, 45, 50, 75]
  },
  {
    numberOfOperands: 3,
    newPrimes: [7],
    objectives: [14, 21, 28, 35, 42, 49, 63, 70, 98]
  },
];
