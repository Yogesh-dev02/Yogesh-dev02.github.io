import { copyFile, mkdir, readFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, '../meet-me');
const target = join(root, 'www');
// Copy only runtime assets; exclude old APKs, search verification, and backend sources.
const files = ['index.html', 'manifest.webmanifest', 'media-worker.js', 'meet-180.png', 'meet-192.png', 'meet-512.png', 'notification-small.png'];
const entry = await readFile(join(source, 'index.html'), 'utf8');
if (!/<head(?:\s|>)/i.test(entry)) throw new Error('Meet Me index.html has no <head> element');
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
for (const file of files) await copyFile(join(source, file), join(target, file));
console.log(`Staged ${files.length} Meet Me web assets in www/`);
