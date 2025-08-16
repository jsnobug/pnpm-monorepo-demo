import { defineConfig, type Format } from 'tsdown';

import fs from 'node:fs';
import path from 'node:path';
const packagesDir = path.resolve(__dirname, 'packages');
const packageFiles = fs.readdirSync(packagesDir);

function outPut(pkgPath: string) {
  return {
    entry: `./packages/${pkgPath}/src/index.ts`,
    dts: {
      sourcemap: true,
      build: true,
    },
    format: ['esm', 'cjs', 'umd'] as Format[],
    clean: true,
    treeshake: true,
    minify: true,
    outDir: `./packages/${pkgPath}/dist`,
    globalName: 'webMonitor',
  };
}
const conifg = packageFiles.map((pkgPath: string) => outPut(pkgPath));
export default defineConfig(conifg);
