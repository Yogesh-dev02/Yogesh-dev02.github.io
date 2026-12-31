import { spawnSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const task = process.argv[2];
if (!['assembleDebug', 'bundleRelease'].includes(task)) throw new Error('Unsupported Gradle task');
const cwd = resolve(dirname(fileURLToPath(import.meta.url)), '../android');
const result = spawnSync(process.platform === 'win32' ? 'gradlew.bat' : './gradlew', [task], {
  cwd, stdio: 'inherit', shell: process.platform === 'win32'
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
