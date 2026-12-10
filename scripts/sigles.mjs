#!/usr/bin/env node
/**
 * sigles.mjs — sigles écrits en clair à leur première apparition sur chaque page (testeurs naïfs du 2026-11-14,
 * 2e tour : « DMV », « MVD », « DC », « APRN » jamais expliqués). Liste : src/data/sigles.json (formes longues =
 * noms des agences de states.json). Parcourt le texte de <main> dans l'ordre de lecture ; le texte des
 * <astro-island> n'est jamais modifié (React compare son rendu au HTML servi) : les résultats des outils écrivent
 * déjà leurs sigles en clair (lib/engine/placard.ts, spellOut), et un sigle vu dans un outil compte comme expliqué.
 * Laissés intacts : attributs, <script>, <style>, numéros de formulaire (« MVD 10383 », « DMV-41-TR »).
 * Usage : node scripts/sigles.mjs [dist]          (appelé par `npm run build`)
 *         node scripts/sigles.mjs [dist] --check  (code 1 si un sigle reste sans forme longue à sa 1re apparition)
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = process.argv.find((a, i) => i > 1 && !a.startsWith('--')) || 'dist';
const CHECK = process.argv.includes('--check');
const SIGLES = JSON.parse(await readFile(new URL('../src/data/sigles.json', import.meta.url), 'utf8')).sigles;
const re = (s) => new RegExp(`(?<![\\w-])(?<!Washington, )${s}(?![\\w-])(?! ?\\d)`);

async function* pages(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* pages(p); else if (e.name.endsWith('.html')) yield p;
  }
}

let fixed = 0, missing = [];
for await (const f of pages(dist)) {
  const html = await readFile(f, 'utf8');
  const a = html.indexOf('<main'), b = html.indexOf('</main>');
  if (a < 0 || b < 0) continue;
  const done = new Set();
  let island = 0, skip = 0;
  const main = html.slice(a, b).split(/(<[^>]*>)/).map((tok) => {
    if (tok.startsWith('<')) {
      if (/^<astro-island\b/.test(tok)) island++; else if (/^<\/astro-island>/.test(tok)) island--;
      else if (/^<(script|style)\b/.test(tok)) skip++; else if (/^<\/(script|style)>/.test(tok)) skip--;
      return tok;
    }
    if (skip || !tok.trim()) return tok;
    let x = tok;
    for (const [s, long] of SIGLES) {
      if (done.has(s)) continue;
      const m = re(s).exec(x);
      if (!m) { if (new RegExp(`Washington, ${s}\\b`).test(x)) done.add(s); continue; }
      done.add(s);
      const after = x.slice(m.index + s.length);
      if (/^ \(/.test(after)) continue;
      if (island) { missing.push(`${f}: ${s} (outil)`); continue; }
      if (CHECK) { missing.push(`${f}: ${s}`); continue; }
      x = x.slice(0, m.index + s.length) + ` (${long})` + after; fixed++;
    }
    return x;
  }).join('');
  if (!CHECK) await writeFile(f, html.slice(0, a) + main + html.slice(b));
}
console.log(`sigles : ${fixed} sigle(s) écrit(s) en clair${missing.length ? `, ${missing.length} restant(s)` : ''}`);
if (missing.length) { console.log(missing.slice(0, 30).join('\n')); if (CHECK) process.exit(1); }
