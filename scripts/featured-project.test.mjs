import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const project = readFileSync('src/components/sections/Projects.tsx', 'utf8');
const showcase = readFileSync('src/components/ui/AppShowcase.tsx', 'utf8');
const css = readFileSync('src/styles/index.css', 'utf8');
const translations = readFileSync('src/i18n/translations.ts', 'utf8');

test('featured project keeps its store, evidence and product facts first in reading order', () => {
  const gallery = project.indexOf('<AppShowcase />');
  for (const marker of ['play.google.com/store/apps/details?id=com.alvarominarro.lolesportstracker', 'metrics.primaryValue', 'metrics.secondaryValue', 'className="evidence-note"', 't.projects.architectureDescription', 't.projects.platformDescription']) {
    assert.ok(project.indexOf(marker) >= 0 && project.indexOf(marker) < gallery, `${marker} must precede the gallery`);
  }
  assert.match(project, /t\.projects\.playCta/);
  assert.match(translations, /playCta: 'Ver en Google Play'/);
  assert.match(translations, /playCta: 'View on Google Play'/);
  assert.match(project, /<\/div>\s*<AppShowcase \/>\s*<\/article>/);
  assert.match(css, /\.project-mark\s*\{[^}]*max-width:\s*4rem/s);
});

test('featured project stacks on narrow screens and places the gallery in a dedicated right column on desktop', () => {
  assert.match(css, /\.flagship\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)\s*;/);
  assert.match(css, /@media\s*\(min-width:\s*1024px\)\s*\{\s*\.flagship\s*\{[^}]*grid-template-columns:\s*minmax\(0, [\d.]+fr\)\s+minmax\(0, [\d.]+fr\)/);
  assert.match(css, /\.flagship\s*>\s*\.app-showcase\s*\{[^}]*grid-column:\s*2\s*;/);
});

test('CV fallback figures show no provenance note while Google Play figures retain their dated disclosure', () => {
  assert.match(project, /metrics\.source === 'google-play'\s*&&\s*\(\s*<p className="evidence-note">/);
  assert.match(project, /<time dateTime=\{metrics\.observedOn\}>\{metrics\.observedDate\}<\/time>/);
  assert.match(project, /t\.projects\.reportingDelay/);
  assert.doesNotMatch(project, /t\.projects\.snapshot/);
});

test('carousel controls precede the complete capture stage', () => {
  assert.ok(showcase.indexOf('className="showcase-controls"') < showcase.indexOf('className="showcase-grid"'));
  assert.match(css, /\.showcase-screen\s*\{[^}]*height:\s*auto/s);
});
