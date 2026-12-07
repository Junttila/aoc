const {spawn} = require('node:child_process');
const fs = require('node:fs');

const entry = 'build/index.js';
const child = spawn(
  process.execPath,
  ['--watch', '--enable-source-maps', entry],
  {stdio: 'inherit'}
);

let timer;
const watcher = fs.watch('src/solutions', {recursive: true}, (_event, filename) => {
  if (filename === null || !filename.endsWith('.txt')) {
    return;
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    const now = new Date();
    try {
      fs.utimesSync(entry, now, now);
    } catch {
      // The compiled entry is not there until tsc has run.
    }
  }, 30);
});

function stop() {
  clearTimeout(timer);
  watcher.close();
  if (child.exitCode === null && child.signalCode === null) {
    child.kill('SIGTERM');
  }
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);
child.on('exit', code => {
  watcher.close();
  process.exit(code ?? 0);
});
