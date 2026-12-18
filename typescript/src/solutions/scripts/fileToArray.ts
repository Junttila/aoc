import {readFileSync} from 'node:fs';

export function fileToArray(fileName: string) {
  return readFileSync(fileName, 'utf8').split('\n');
}
