import type {Solution} from '../../../types.ts';

const checkpoints = 'roygbv';
const solutions: Array<Solution> = [
  // Solution part 1
  (lines: string[]) => {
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
    const instructions = lines[0]
      .split('')
      .reduce(
        (acc, c) => acc.set(c, (acc.get(c) ?? 0) + 1),
        new Map<string, number>()
      );
    let currentPos = 'r';
    let totalDistance = 0;
    let programResult = '';
    while (instructions.values().some(value => value > 0)) {
      // console.log(instructions.entries());
      const availableInstructions = Array.from(instructions.keys()).filter(
        k => (instructions.get(k) ?? 0) > 0
      );
      // console.log(availableInstructions);

      const bestInstruction = availableInstructions.sort(
        (a, b) =>
          rankInstruction(currentPos, b) - rankInstruction(currentPos, a)
      )[0];
      const distance = rankInstruction(currentPos, bestInstruction);

      totalDistance += distance;
      instructions.set(
        bestInstruction,
        (instructions.get(bestInstruction) ?? 1) - 1
      );
      programResult += bestInstruction;
      currentPos = bestInstruction;
    }
    console.log(programResult)
    return totalDistance;
  },
];

function rankInstruction(position: string, instruction: string) {
  const currentPos = checkpoints.indexOf(position);
  const targetPos = checkpoints.indexOf(instruction);
  if (targetPos === -1 || targetPos === -1) return 0;
  const diff = targetPos - currentPos;
  const movement =
    diff === 0
      ? checkpoints.length
      : diff < 0
        ? diff + checkpoints.length
        : diff;
  return movement;
}

export default solutions;
