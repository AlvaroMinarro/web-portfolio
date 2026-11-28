import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const project = readFileSync('src/components/sections/Projects.tsx', 'utf8');
const showcase = readFileSync('src/components/ui/AppShowcase.tsx', 'utf8');
const css = readFileSync('src/styles/index.css', 'utf8');
const translations = readFileSync('src/i18n/translations.ts', 'utf8');

test('featured project surfaces its store, evidence and product facts before a full-width gallery', () => {
  const gallery = project.indexOf('<AppShowcase />');
  for (const marker of ['play.google.com/store/apps/details?id=com.alvarominarro.lolesportstracker', 'metrics.primaryValue', 'metrics.secondaryValue', 'className="evidence-note"', 't.projects.architectureDescription', 't.projects.platformDescription']) {
    assert.ok(project.indexOf(marker) >= 0 && project.indexOf(marker) < gallery, `${marker} must precede the gallery`);
  }
  assert.match(project, /t\.projects\.playCta/);
  assert.match(translations, /playCta: 'Ver en Google Play'/);
  assert.match(translations, /playCta: 'View on Google Play'/);
  assert.match(project, /<\/div>\s*<AppShowcase \/>\s*<\/article>/);
  assert.match(css, /\.project-mark\s*\{[^}]*max-width:\s*4rem/s);
  assert.match(css, /\.app-showcase\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/s);
});

test('carousel controls precede the complete capture stage', () => {
  assert.ok(showcase.indexOf('className="showcase-controls"') < showcase.indexOf('className="showcase-grid"'));
  assert.match(css, /\.showcase-screen\s*\{[^}]*height:\s*auto/s);
});
