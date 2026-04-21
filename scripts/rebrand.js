#!/usr/bin/env node
/*
 * One-shot rebranding script. Run once after copying the Neha Lernt
 * project to this directory. Rewrites branding strings, storage keys,
 * JS globals, cache names, and curriculum metadata. Leaves question
 * JSONs alone (they are rewritten separately for the Klasse 4 BW
 * curriculum). Safe to re-run — replacements are idempotent.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// Order matters: longer/more-specific patterns first so later shorter
// patterns don't catch them twice.
const PAIRS = [
  // JS globals
  [/NehaStorage/g,   'NehaStorage'],
  [/NehaQuestions/g, 'NehaQuestions'],
  [/NehaQuiz/g,      'NehaQuiz'],
  [/NehaHistory/g,   'NehaHistory'],
  [/NehaReport/g,    'NehaReport'],

  // Log tags
  [/\[Neha/g, '[Neha'],

  // App title
  [/Neha Lernt/g, 'Neha Lernt'],
  [/neha-lernt/g, 'neha-lernt'],
  [/neha-zeugnis/g, 'neha-zeugnis'],

  // localStorage keys / cache names
  [/neha\.progress\.math/g,   'neha.progress.math'],
  [/neha\.progress\.german/g, 'neha.progress.german'],
  [/neha\.history/g,  'neha.history'],
  [/neha\.streak/g,   'neha.streak'],
  [/neha\.settings/g, 'neha.settings'],
  [/neha\.session/g,  'neha.session'],
  [/__nl_probe__/g, '__nl_probe__'],
  [/nl-shell-/g,    'nl-shell-'],
  [/nl-data-/g,     'nl-data-'],

  // Curriculum metadata
  [/Klasse 4/g, 'Klasse 4'],
  [/Baden-Württemberg/g, 'Baden-Württemberg'],

  // Personal name (proper noun, case-sensitive)
  [/Neha/g, 'Neha'],
  [/neha/g, 'neha'],
];

const SKIP_DIRS = new Set(['.git', 'node_modules', 'data', 'icons']);
const TEXT_EXT = new Set(['.md', '.html', '.css', '.js', '.json']);

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(p));
    } else if (TEXT_EXT.has(path.extname(entry.name))) {
      results.push(p);
    }
  }
  return results;
}

let changed = 0;
for (const file of walk(ROOT)) {
  const before = fs.readFileSync(file, 'utf8');
  let after = before;
  for (const [re, sub] of PAIRS) after = after.replace(re, sub);
  if (after !== before) {
    fs.writeFileSync(file, after);
    changed++;
    console.log('rebranded:', path.relative(ROOT, file));
  }
}
console.log(`\n${changed} file(s) updated.`);
