'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const landing = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const closed = fs.readFileSync(path.join(root, 'closed-testing.html'), 'utf8');

const PLAY = 'https://play.google.com/store/apps/details?id=com.arcanatable';
test('Both pages send visitors to Google Play, with no leftover invitation copy', () => {
  for (const page of [landing, closed]) {
    assert.ok(page.includes(`href="${PLAY}"`));
    assert.doesNotMatch(page, /not a public release|Request a(?: test)? invitation|0\.35\.0-beta1|debug APK/i);
  }
});
test('Current feature copy lists what the app supports and that it is a beta', () => {
  for (const phrase of [
    'four players', 'Offline AI', 'local Wi-Fi', 'Online rooms', 'Import a deck list', 'Pauper', 'Forge is licensed under GPL-3.0',
  ]) assert.ok(landing.includes(phrase), 'Missing current feature/status: ' + phrase);
  assert.match(landing, /It is a beta, so some cards and prompts may not work as expected/);
});
test('The build shown and the published source are the same build', () => {
  const build = landing.match(/Latest build: (\d+)/)[1];
  assert.ok(landing.includes(`<h2>Build ${build}</h2>`));
  assert.ok(landing.includes(`https://github.com/AARMOU/arcana-chimera/releases/tag/chimera-0.35.0-chimera-${build}"`));
});
test('Historical marketing screenshots are explicitly identified as earlier captures', () => {
  assert.match(landing, /Genuine app captures · Earlier builds/);
  assert.match(landing, /These screenshots show earlier Android builds and do not match the current interface exactly/);
  assert.match(landing, /These genuine app captures are from earlier builds and do not match the current interface exactly/);
});
test('All same-page anchor links point to unique IDs', () => {
  const ids = [...landing.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
  assert.equal(ids.length, new Set(ids).size, 'duplicate section ID');
  for (const [,anchor] of landing.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(anchor), 'missing section ID: ' + anchor);
  }
});
test('Referenced local links and assets exist in the site source tree', () => {
  for (const [pageName,content] of [['index.html',landing], ['closed-testing.html',closed]]) {
    for (const [,url] of content.matchAll(/(?:href|src)="(\.\/[^"#?]+)(?:[?#][^"]*)?"/g)) {
      if (url === './') continue;
      const relative = url.slice(2);
      assert.ok(!relative.split('/').includes('..'), 'invalid local URL: ' + url);
      assert.ok(fs.existsSync(path.join(root, relative)), pageName + ' points to missing ' + url);
    }
  }
});
