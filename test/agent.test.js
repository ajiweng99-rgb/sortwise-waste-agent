import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { handleMessage } from '../src/agent.js';

describe('agent — direct classification', () => {
  it('answers banana peel with a verdict', () => {
    const r = handleMessage('t1', 'banana peel');
    assert.equal(r.type, 'verdict');
    assert.equal(r.verdict.category, 'organic');
    assert.match(r.text, /Compost/);
  });
  it('answers in Indonesian too', () => {
    const r = handleMessage('t2', 'kulit pisang');
    assert.equal(r.type, 'verdict');
    assert.equal(r.verdict.category, 'organic');
  });
});

describe('agent — clarification flow', () => {
  it('"bottle" asks, then the answer resolves to a verdict', () => {
    const r1 = handleMessage('t3', 'bottle');
    assert.equal(r1.type, 'clarify');
    assert.ok(r1.options.length >= 3);
    const r2 = handleMessage('t3', '1');
    assert.equal(r2.type, 'verdict');
    assert.equal(r2.verdict.item, 'plastic bottle');
    assert.equal(r2.verdict.category, 'recyclable');
  });
  it('an unclear answer repeats the question instead of guessing', () => {
    handleMessage('t4', 'box');
    const r = handleMessage('t4', 'umm not sure');
    assert.equal(r.type, 'clarify');
  });
  it('a named option also resolves', () => {
    handleMessage('t5', 'box');
    const r = handleMessage('t5', 'greasy pizza box');
    assert.equal(r.type, 'verdict');
    assert.equal(r.verdict.category, 'residual');
  });
});

describe('agent — commands', () => {
  it('help explains the commands', () => {
    const r = handleMessage('t6', 'help');
    assert.equal(r.type, 'text');
    assert.match(r.text, /my week/);
  });
  it('tips returns one tip', () => {
    const r = handleMessage('t7', 'tips');
    assert.equal(r.type, 'text');
    assert.match(r.text, /💡/);
  });
  it('unknown item stays honest in chat', () => {
    const r = handleMessage('t8', 'quantum flux capacitor');
    assert.equal(r.type, 'unknown');
    assert.match(r.text, /don't know/);
  });
  it('sessions are independent', () => {
    handleMessage('t9a', 'bottle');
    const r = handleMessage('t9b', 'banana peel');
    assert.equal(r.type, 'verdict', 'other session pending question must not leak');
  });
});
