import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const component = readFileSync('src/components/ui/AppShowcase.tsx', 'utf8');
const css = readFileSync('src/styles/index.css', 'utf8');
const translations = readFileSync('src/i18n/translations.ts', 'utf8');

test('complete original screens stay paired with their localized captions', () => {
  for (const name of ['mosaic.webp', 'match-details.webp', 'stats.webp', 'widget.webp']) assert.ok(component.includes(name));
  for (const id of ['mosaic', 'details', 'stats', 'widget']) assert.match(component, new RegExp(`id: '${id}'`));
  assert.match(component, /<figure[\s\S]*?src=\{screen\.src\}[\s\S]*?<figcaption[\s\S]*?t\.projects\.showcase\[screen\.id\]\.label[\s\S]*?t\.projects\.showcase\[screen\.id\]\.text/);
  assert.match(css, /\.showcase-screen\s*\{[^}]*height:\s*auto/s);
  assert.doesNotMatch(css, /\.showcase-screen\s*\{[^}]*object-fit:\s*cover/s);
  assert.doesNotMatch(translations, /estadísticas del torneo en tablet|tournament statistics on tablet/i);
});

test('manual carousel exposes controls, position, focus and crossfade without intercepting scroll', () => {
  assert.match(component, /onKeyDown=/);
  assert.match(component, /ArrowLeft/);
  assert.match(component, /ArrowRight/);
  assert.match(component, /onTouchStart=/);
  assert.match(component, /onTouchEnd=/);
  assert.match(component, /aria-live="polite"/);
  assert.match(component, /aria-hidden=/);
  assert.match(component, /showcase\.previous/);
  assert.match(component, /showcase\.next/);
  assert.doesNotMatch(component, /preventDefault|setInterval|IntersectionObserver/);
  assert.match(css, /transition:\s*opacity/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.showcase[^,{]*:focus-visible/);
  assert.match(css, /touch-action:\s*pan-y/);
});

test('carousel navigation wraps and swipe ignores short or vertical gestures', async () => {
  const source = readFileSync('src/utils/appShowcase.ts', 'utf8');
  const js = ts.transpile(source, { module: ts.ModuleKind.ESNext });
  const { nextIndex, swipeDirection } = await import(`data:text/javascript,${encodeURIComponent(js)}`);
  assert.equal(nextIndex(0, -1, 4), 3);
  assert.equal(nextIndex(3, 1, 4), 0);
  assert.equal(nextIndex(1, 1, 4), 2);
  assert.equal(swipeDirection(100, 10, 30, 20), 1);
  assert.equal(swipeDirection(10, 10, 80, 20), -1);
  assert.equal(swipeDirection(10, 10, 30, 12), 0);
  assert.equal(swipeDirection(10, 10, 60, 100), 0);
});
