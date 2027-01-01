import { createWriteStream, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { ZipFile } from 'yazl';

if (!process.env.npm_execpath) throw new Error('Run this script with npm run package:demo.');
const build = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, VITE_DATASET: 'sample', VITE_OWNER_LOGIN: '' },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

mkdirSync('release', { recursive: true });
const output = createWriteStream('release/portfolio-demo.zip');
const archive = new ZipFile();
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
archive.on('error', (error) => archive.outputStream.destroy(error));
const completed = pipeline(archive.outputStream, output);

function addDirectory(directory, prefix) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const name = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      addDirectory(path, name);
    } else if (entry.isFile()) {
      archive.addFile(path, name, { compressionLevel: 9 });
    } else {
      throw new Error(`Unsupported demo file: ${path}`);
    }
  }
}

addDirectory('dist', 'site');
archive.addBuffer(Buffer.from(`${version}\n`), 'VERSION');
archive.addFile('scripts/demo-server.mjs', 'server.mjs');
archive.addFile('scripts/start.bat', 'start.bat');
archive.addFile('scripts/start.sh', 'start.sh', { mode: 0o100755 });
archive.end();
await completed;
console.log(`Created release/portfolio-demo.zip (${output.bytesWritten} bytes)`);
