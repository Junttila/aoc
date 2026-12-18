import type {Solution} from '../../../types.ts';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const checkpoints = 'roygbv';

    let distance = 0;

    lines[0].split('').reduce((acc, c) => {
      const targetPos = checkpoints.indexOf(c);
      if (targetPos === -1) return acc;
      const diff = targetPos - acc;
      const movement =
        diff === 0
          ? checkpoints.length
          : diff < 0
            ? diff + checkpoints.length
            : diff;
      distance += movement;
      return targetPos;
    }, 0);

    return distance;
  },
  // Solution part 2
  (lines: string[]) => {
    lines.length++;
    return 'no answer';
  },
];

export default solutions;
