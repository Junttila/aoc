import type {Solution} from '../../../types.ts';

const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
    const counts = lines.reduce(
      (acc, l) => acc.set(l, (acc.get(l) ?? 0) + 1),
      new Map<string, number>()
    );

    return Array.from(counts.keys())
      .sort((a, b) => (counts.get(a) ?? 0) - (counts.get(b) ?? 0))
      .slice(-3)
      .reduce((acc, s) => acc * Number(s), 1);
  },
  // Solution part 2
  (lines: string[]) => {
    const counts = lines.reduce(
      (acc, l) => acc.set(l, (acc.get(l) ?? 0) + 1),
      new Map<string, number>()
    );

    const sorted = Array.from(counts.keys()).sort(
      (a, b) => (counts.get(a) ?? 0) - (counts.get(b) ?? 0)
    );

    return sorted.slice(0, 3).reduce((acc, s) => acc * Number(s), 1);
  },
];

export default solutions;
