const test = require('node:test');
const assert = require('node:assert');
const Core = require('../core.js');

test('cleans Indian numbers', () => {
  for (const n of ['98765 43210', '09876543210', '+91 98765-43210']) assert.strictEqual(Core.phone('91', n).value, '919876543210');
  assert.ok(Core.phone('91', '12345').error);
});
test('builds links and buttons safely', () => {
  assert.strictEqual(Core.link('919876543210', 'a&b c'), 'https://wa.me/919876543210?text=a%26b%20c');
  assert.ok(!Core.button('https://wa.me/1?text=%22"><script>').includes('"><script>'));
});
test('templates exist in four languages', () => assert.deepStrictEqual(Object.keys(Core.TEMPLATES), ['en', 'hi', 'bn', 'ne']));
