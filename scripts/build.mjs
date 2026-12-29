import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });

// 1. Main game bundle (unchanged)
await esbuild.build({
  entryPoints: [path.join(root, 'src/main.ts')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  outfile: path.join(root, 'dist/app.js'),
  sourcemap: true,
});
console.log('Built dist/app.js');

// 2. Simulator GUI Web Worker bundle (standalone for HTTP/HTTPS + inlined for file:// Blob Worker)
const simWorkerOut = path.join(root, 'dist/sim-worker.js');
await esbuild.build({
  entryPoints: [path.join(root, 'src/sim/simWorker.ts')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  outfile: simWorkerOut,
  sourcemap: false,
});
const simWorkerBundleCode = fs.readFileSync(simWorkerOut, 'utf8');
console.log(`Built dist/sim-worker.js (${simWorkerBundleCode.length} bytes)`);

// 3. Simulator GUI main page bundle
await esbuild.build({
  entryPoints: [path.join(root, 'src/sim/simApp.ts')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  outfile: path.join(root, 'dist/sim.js'),
  sourcemap: true,
  define: {
    __SIM_WORKER_BUNDLE__: JSON.stringify(simWorkerBundleCode),
  },
});
console.log('Built dist/sim.js');
