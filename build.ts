import esbuild from 'esbuild';
import { copy } from 'esbuild-plugin-copy';

await esbuild.build({
  logLevel: 'info',
  entryPoints: ['./src/index.ts'],
  outdir: './dist',
  treeShaking: false,
  minify: false,
  bundle: true,
  sourcemap: true,
  platform: 'node',
  format: 'esm',
  plugins: [
    copy({
      assets: [
        {
          from: ['./appsscript.json'],
          to: ['./appsscript.json']
        }
      ]
    })
  ]
})