import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const portfolio = readFileSync('src/data/portfolio.ts', 'utf8');

test('Llamas and connected-systems capabilities use the confirmed automation stack', () => {
  const stack = portfolio.match(/const automationTools = \[([^\]]+)\];/)?.[1];
  assert.ok(stack, 'A shared automation stack must exist');
  assert.deepEqual([...stack.matchAll(/'([^']+)'/g)].map(match => match[1]), [
    'Lua', 'LogicMachine', 'KNX', 'Zigbee', 'Home Assistant', 'Shelly',
  ]);
  assert.match(portfolio, /id: 'systems',\s*tools: automationTools/);
  assert.match(portfolio, /id: 'llamas',\s*company: 'Llamas',\s*category: 'employment',\s*technologies: automationTools/);
});
