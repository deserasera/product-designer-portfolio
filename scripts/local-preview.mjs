import fs from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const stateDir = path.join(root, '.preview');
const recordFile = path.join(stateDir, 'server.json');
const logFile = path.join(stateDir, 'server.log');
const astro = path.join(root, 'node_modules', 'astro', 'astro.js');
const url = 'http://127.0.0.1:4321/';
const action = process.argv[2] || 'start';

async function isReady() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1500) });
    return response.ok && (await response.text()).includes('Eldia Desera');
  } catch { return false; }
}

if (action === 'stop') {
  let record;
  try { record = JSON.parse(await fs.readFile(recordFile, 'utf8')); }
  catch { console.log('No Product Designer preview process saved.'); process.exit(0); }
  let command = '';
  try { command = execFileSync('/bin/ps', ['-p', String(record.pid), '-o', 'command='], { encoding: 'utf8' }); }
  catch { console.log('The Product Designer preview is already stopped.'); process.exit(0); }
  if (!command.includes(astro) || !command.includes('--port 4321')) {
    throw new Error('The saved process no longer matches this Product Designer preview; nothing was stopped.');
  }
  process.kill(record.pid, 'SIGTERM');
  await fs.unlink(recordFile);
  console.log('Product Designer preview stopped.');
  process.exit(0);
}

if (action !== 'start') throw new Error('Use start or stop.');
if (await isReady()) {
  console.log(`Product Designer preview is already running: ${url}`);
  process.exit(0);
}

await fs.mkdir(stateDir, { recursive: true });
const log = await fs.open(logFile, 'a');
const child = spawn(process.execPath, [astro, 'dev', '--host', '127.0.0.1', '--port', '4321'], {
  cwd: root,
  detached: true,
  stdio: ['ignore', log.fd, log.fd],
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
});
child.on('error', error => { console.error(error.message); process.exitCode = 1; });
child.unref();
await log.close();
await fs.writeFile(recordFile, JSON.stringify({ pid: child.pid, url, startedAt: new Date().toISOString() }, null, 2) + '\n');

for (let attempt = 0; attempt < 40; attempt++) {
  if (await isReady()) {
    console.log(`Product Designer preview is running: ${url}`);
    console.log('It runs separately from this command. Use npm run stop:local to stop it.');
    process.exit(0);
  }
  await new Promise(resolve => setTimeout(resolve, 250));
}
console.error(`The preview did not become ready. Check ${logFile}`);
console.error((await fs.readFile(logFile, 'utf8')).slice(-1800));
process.exitCode = 1;
