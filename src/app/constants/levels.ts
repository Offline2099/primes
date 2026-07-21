import { LevelData } from '../types/level-data.interface';

export const LEVELS: LevelData[] = [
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
  {
    numberOfOperands: 3,
    newPrimes: [11],
    objectives: [22, 33, 44, 55, 66, 77, 99]
  },
  {
    numberOfOperands: 4,
    newPrimes: [],
    objectives: [16, 24, 36, 40, 54, 56, 60, 81, 84, 88, 90, 100]
  },
  {
    numberOfOperands: 3,
    newPrimes: [13, 17],
    objectives: [26, 34, 39, 51, 52, 65, 68, 78, 85, 91]
  },
  {
    numberOfOperands: 3,
    newPrimes: [19, 23, 29, 31],
    objectives: [38, 46, 57, 58, 62, 69, 76, 87, 92, 93, 95]
  },
  {
    numberOfOperands: 6,
    newPrimes: [37,	41,	43,	47,	53,	59,	61,	67,	71, 73,	79,	83,	89,	97],
    objectives: [32, 48, 64, 72, 74, 80, 82, 86, 94, 96]
  }
];
