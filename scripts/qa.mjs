import { spawn } from 'node:child_process';

const port = 4174;
const command = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const args = ['run', 'preview', '--', '--host', '127.0.0.1', '--port', String(port)];
const executable = process.platform === 'win32' ? (process.env.ComSpec ?? 'cmd.exe') : command;
const spawnArgs =
  process.platform === 'win32' ? ['/d', '/s', '/c', `${command} ${args.join(' ')}`] : args;
const server = spawn(executable, spawnArgs, { stdio: ['ignore', 'pipe', 'pipe'] });

let output = '';
server.stdout.on('data', (chunk) => {
  output += chunk.toString();
});
server.stderr.on('data', (chunk) => {
  output += chunk.toString();
});

const deadline = Date.now() + 15_000;
while (Date.now() < deadline) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/`);
    const html = await response.text();
    if (response.ok && html.includes('<div id="root"></div>') && html.includes('Latihan PSAS')) {
      console.log(`QA smoke passed: production preview responded on http://127.0.0.1:${port}/`);
      server.kill();
      process.exit(0);
    }
  } catch {
    // Vite may still be starting.
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

server.kill();
console.error('QA smoke failed: production preview did not return the expected app shell.');
console.error(output);
process.exit(1);

