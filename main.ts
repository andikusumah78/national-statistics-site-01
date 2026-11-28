// DataNusa — program penyerahan entri (Node 22, pustaka standar saja).
//
// Situsnya tinggal di app/ sebagai berkas statis (index.html, CSS, dan
// modul JavaScript biasa, tanpa langkah build dan tanpa permintaan jaringan).
// Program ini menyalin app/ dan screenshots/ dari samping berkas ini ke
// direktori keluaran, lalu menulis dossier.json di sana dengan buildDossier
// dari vendor/makefun-frontend.ts. Berkas vendor itu salinan dari kit dan
// tidak diubah: pemeriksa mengharuskan dossier.json sama persis dengan yang
// ditulis salinan pustaka miliknya sendiri.
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// Batas yang sama dengan yang dipakai pemeriksa gerbang: paling banyak
// 4 tangkapan layar @ 256 KiB, app/ paling banyak 993 entri dan 16 MiB,
// dan teks dossier paling banyak 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
