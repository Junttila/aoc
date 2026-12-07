import {Solution} from '../../../types';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const checkpoints = 'roygbv';

    let distance = 0;

    const pos = lines[0].split('').reduce((acc, c) => {
      const targetPos = checkpoints.indexOf(c);
      if (targetPos === -1) return acc;
      const diff = targetPos - acc;
      const movement =
        diff === 0
          ? checkpoints.length
          : diff < 0
          ? diff + checkpoints.length
          : diff;
      console.log({movement});
      distance += movement;
      return (acc + movement) % checkpoints.length;
    }, 0);

    console.log(distance);
    return 'no answer';
  },
  // Solution part 2
  (lines: string[]) => {
    lines.length++;
    return 'no answer';
  },
];

export default solutions;
