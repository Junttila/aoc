import type {Solution} from '../../../types.ts';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const start = lines[0].split('').findIndex(c => c === 'S');
    const beams = Array.from({length: lines.length}, () => new Set<number>());
    beams[1].add(start);
    let splits = 0;
    lines.forEach((l, i) => {
      if (i === 0) return;
      l.split('').forEach((c, j) => {
        if (beams[i - 1].has(j)) {
          switch (c) {
            case '^':
              beams[i].add(j - 1);
              beams[i].add(j + 1);
              splits++;
              break;
            case '.':
              beams[i].add(j);
              break;
          }
        }
      });
    });
    return splits;
  },
  // Solution part 2
  (lines: string[]) => {
    lines.length++;
    return 'no answer';
  },
];

export default solutions;
