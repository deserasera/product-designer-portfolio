import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/import-miiz-screens.mjs /path/to/miiz-flow-screens.json [--dry-run]');
const file = await fs.readFile(input, 'utf8');
if (file.length > 100 * 1024 * 1024) throw new Error('Screen pack exceeds 100 MB.');
const pack = JSON.parse(file);
if (pack.version !== 1 || pack.project !== 'miiz' || !pack.screens || Array.isArray(pack.screens)) throw new Error('Not a MiiZ screen pack.');
const source = await fs.readFile(path.join(root, 'src/data/miiz-flow.ts'), 'utf8');
const allowed = new Set([...source.matchAll(/step\('([a-z0-9-]+)'/g)].map(match => match[1]));
const files = Object.entries(pack.screens).map(([id, data]) => {
  if (!allowed.has(id) || typeof data !== 'string' || data.length > 17_000_000) throw new Error(`Invalid screen: ${id}`);
  const match = data.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=\r\n]+)$/);
  if (!match) throw new Error(`Unsupported image: ${id}`);
  const bytes = Buffer.from(match[2], 'base64');
  const format = match[1];
  const valid = format === 'png' ? bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : format === 'jpeg' ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 : bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (!valid) throw new Error(`Image signature does not match its format: ${id}`);
  return { id, ext: format === 'jpeg' ? 'jpg' : format, bytes };
});
if (!files.length) throw new Error('Screen pack is empty.');
if (process.argv.includes('--dry-run')) {
  console.log(`Valid pack: ${files.length} screens. No files changed.`);
} else {
  const directory = path.join(root, 'public/images/miiz-flow');
  await fs.mkdir(directory, { recursive: true });
  for (const { id, ext, bytes } of files) {
    const target = path.join(directory, `${id}.${ext}`);
    await fs.writeFile(`${target}.tmp`, bytes);
    await fs.rename(`${target}.tmp`, target);
    for (const oldExt of ['png', 'jpg', 'jpeg', 'webp'].filter(value => value !== ext)) await fs.rm(path.join(directory, `${id}.${oldExt}`), { force: true });
  }
  console.log(`Installed ${files.length} screens. Rebuild or reload the local preview. Nothing was published.`);
}
