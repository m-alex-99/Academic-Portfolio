import { createWriteStream, mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { ZipArchive } from 'archiver';

if (!process.env.npm_execpath) throw new Error('Run this script with npm run package:demo.');
const build = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, VITE_DATASET: 'sample', VITE_OWNER_LOGIN: '' },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

mkdirSync('release', { recursive: true });
const output = createWriteStream('release/portfolio-demo.zip');
const archive = new ZipArchive({ zlib: { level: 9 } });
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
output.on('close', () => console.log(`Created release/portfolio-demo.zip (${archive.pointer()} bytes)`));
output.on('error', (error) => { throw error; });
archive.on('error', (error) => { throw error; });
archive.pipe(output);
archive.directory('dist', 'site');
archive.append(`${version}\n`, { name: 'VERSION' });
archive.file('scripts/demo-server.mjs', { name: 'server.mjs' });
archive.file('scripts/start.bat', { name: 'start.bat' });
archive.file('scripts/start.sh', { name: 'start.sh', mode: 0o755 });
await archive.finalize();
