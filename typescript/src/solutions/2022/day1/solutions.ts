import {splitArray} from '../../scripts/splitArray.ts';
import type {Solution} from '../../../types.ts';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const result = splitArray(lines, '').map(v => {
      return v.map(v2 => Number.parseInt(v2)).reduce((v2, a) => v2 + a);
    }, 0);
    return Math.max(...result).toString();
  },
  // Solution part 2
  (lines: string[]) => {
    const result = splitArray(lines, '').map(v => {
      return v.map(v2 => Number.parseInt(v2)).reduce((v2, a) => v2 + a);
    }, 0);
    const sort = result.sort((a, b) => b - a);
    return sort[0] + sort[1] + sort[2];
  },
];

export default solutions;
