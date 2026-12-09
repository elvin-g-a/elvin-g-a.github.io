import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Copies runtime string-referenced asset folders into dist/ during production builds
 * so JS paths work identically in Vite builds and direct GitHub Pages hosting.
 * CSS-referenced assets (assets/UI/ and fonts/) are already bundled by Vite.
 */
const RUNTIME_ASSET_SUBDIRS = [
  'biografia',
  'gallery',
  'intro',
  'juegos',
  'models',
  'music',
  'overlays',
];

function copyStaticFolders(): Plugin {
  return {
    name: 'copy-static-folders',
    closeBundle() {
      const rootDir = process.cwd();
      const distAssetsDir = path.resolve(rootDir, 'dist', 'assets');
      for (const subdir of RUNTIME_ASSET_SUBDIRS) {
        const src = path.resolve(rootDir, 'assets', subdir);
        const dest = path.resolve(distAssetsDir, subdir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true });
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [copyStaticFolders()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
