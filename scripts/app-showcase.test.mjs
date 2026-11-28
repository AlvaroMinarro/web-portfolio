import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const component = readFileSync('src/components/ui/AppShowcase.tsx', 'utf8');
const css = readFileSync('src/styles/index.css', 'utf8');
const translations = readFileSync('src/i18n/translations.ts', 'utf8');

test('each screen is permanently paired with its own caption without scroll state', () => {
  assert.match(component, /screens\.map\(screen => \(\s*<figure[^>]*>[\s\S]*?<img[\s\S]*?src=\{screen\.src\}[\s\S]*?<figcaption[\s\S]*?t\.projects\.showcase\[screen\.id\]\.label[\s\S]*?t\.projects\.showcase\[screen\.id\]\.text[\s\S]*?<\/figcaption>[\s\S]*?<\/figure>/);
  assert.doesNotMatch(component, /IntersectionObserver|useState|is-live/);
  for (const id of ['mosaic', 'details', 'stats', 'widget']) assert.match(component, new RegExp(`id: '${id}'`));
});

test('screens retain their full proportions and captions do not claim tablet imagery', () => {
  assert.match(css, /\.showcase-screen\s*\{[^}]*height:\s*auto/s);
  assert.doesNotMatch(css, /\.showcase-screen\s*\{[^}]*object-fit:\s*cover/s);
  assert.doesNotMatch(translations, /estadísticas del torneo en tablet|tournament statistics on tablet/i);
});
