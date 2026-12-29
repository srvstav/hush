import test from 'node:test';
import assert from 'node:assert/strict';
import { Emitter } from '../src/core/emitter.js';

test('a once callback can rearm itself for the next message', () => {
  const source = new Emitter();
  const seen = [];
  source.once('message', v => {
    seen.push(v);
    source.once('message', next => seen.push(next));
  });
  source.emit('message', 1);
  source.emit('message', 2);
  assert.deepEqual(seen, [1, 2]);
});
