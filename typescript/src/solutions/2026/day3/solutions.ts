import type {Solution} from '../../../types.ts';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const trees = new Set<string>();
    lines.forEach((l, y) => {
      l.split('').forEach((p, x) => {
        if (p === '#') trees.add(`${x},${y}`);
      });
    });
    // console.log({trees});

    const squares = trees
      .values()
      .map(t => t.split(',').map(Number))
      .reduce((acc, [x, y]) => {
        Array.from(trees)
          .map(t => t.split(',').map(Number))
          .filter(([x2, y2]) => y === y2 && x2 > x)
          .forEach(([x2]) => {
            const sideLength = x2 - x;
            // console.log({x, y, sideLength});
            if (
              trees.has(`${x},${y+sideLength}`) &&
              trees.has(`${x+sideLength},${y+sideLength}`)
            ) {
              console.log('square found at', {x, y, sideLength});
              acc++;
            }
          });
        return acc;
      }, 0);
    return squares;
  },
  // Solution part 2
  (lines: string[]) => {
    lines.length++;
    return 'no answer';
  },
];

export default solutions;
