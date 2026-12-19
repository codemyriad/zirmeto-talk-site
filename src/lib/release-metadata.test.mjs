import assert from 'node:assert/strict';
import { test } from 'node:test';
import { latest, releaseLine } from './release-metadata.mjs';

test('each available platform has a single version with matching installers', () => {
  assert.deepEqual(Object.keys(latest).sort(), ['android', 'linux', 'mac']);
  for (const release of Object.values(latest)) {
    assert.ok(release.tag && release.version && Number.isFinite(Date.parse(release.publishedAt)));
    const files = release.links ? release.links.map(([, file]) => file) : [release.file];
    assert.equal(new Set(files).size, files.length);
    for (const file of files) {
      assert.match(file, /^[a-zA-Z0-9._-]+$/);
      assert.ok(file.includes(release.version.split('-')[0]));
    }
  }
});

test('the Linux selector covers five distributions without claiming a common package size', () => {
  assert.equal(latest.linux.links.length, 5);
  assert.doesNotMatch(releaseLine(latest.linux), /MB|undefined|NaN/);
});

test('individual downloads show their own version, date, size and optional install note', () => {
  assert.equal(releaseLine({version:'1.0', publishedAt:'2026-12-19', size:12300000, note:'ARM'}),
    'Version 1.0 · 19 Dec 2026 · 12.3 MB · ARM');
});
