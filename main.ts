import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const GATE_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};

function copyDirectoryClean(srcDir, dstDir) {
  if (existsSync(dstDir)) {
    rmSync(dstDir, { recursive: true, force: true });
  }
  mkdirSync(dstDir, { recursive: true });
  const entries = readdirSync(srcDir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0
  );
  for (const entry of entries) {
    const srcPath = join(srcDir, entry.name);
    const dstPath = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryClean(srcPath, dstPath);
    } else if (entry.isFile()) {
      copyFileSync(srcPath, dstPath);
    }
  }
}

function handInEntry() {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyDirectoryClean(join(ROOT_DIR, 'game'), join(OUTPUT_DIR, 'game'));
  copyDirectoryClean(join(ROOT_DIR, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

  const dossierPath = join(OUTPUT_DIR, 'dossier.json');
  if (existsSync(dossierPath)) {
    rmSync(dossierPath, { force: true });
  }
  const dossierBytes = buildDossier(OUTPUT_DIR, GATE_CAPS);
  writeFileSync(dossierPath, dossierBytes);
}

handInEntry();
