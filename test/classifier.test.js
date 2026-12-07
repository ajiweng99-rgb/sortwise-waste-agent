import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { classify, normalize, levenshtein } from '../src/classifier.js';
import { ITEMS } from '../src/knowledge.js';

describe('normalize', () => {
  it('lowercases and strips punctuation', () => {
    assert.equal(normalize('  Banana PEEL!! '), 'banana peel');
  });
});

describe('levenshtein', () => {
  it('measures edit distance', () => {
    assert.equal(levenshtein('kitten', 'sitting'), 3);
    assert.equal(levenshtein('baterai', 'baterai'), 0);
    assert.equal(levenshtein('baterai', 'bateray'), 1);
  });
});

describe('classify — exact and known items', () => {
  it('banana peel -> organic', () => {
    const v = classify('banana peel');
    assert.equal(v.ok, true);
    assert.equal(v.category, 'organic');
    assert.equal(v.confidence, 1);
  });
  it('Indonesian: baterai -> hazardous', () => {
    const v = classify('baterai');
    assert.equal(v.category, 'hazardous');
    assert.match(v.dispose, /drop-off/);
    assert.ok(v.caution, 'batteries must carry a fire caution');
  });
  it('kulit pisang -> organic (Indonesian alias)', () => {
    assert.equal(classify('kulit pisang').category, 'organic');
  });
  it('pizza box -> residual with grease caution', () => {
    const v = classify('pizza box');
    assert.equal(v.category, 'residual');
    assert.match(v.caution, /greasy/i);
  });
  it('old phone -> ewaste', () => {
    assert.equal(classify('old phone').category, 'ewaste');
  });
  it('cooking oil -> hazardous, never the drain', () => {
    const v = classify('minyak goreng');
    assert.equal(v.category, 'hazardous');
    assert.match(v.caution, /drain/i);
  });
  it('every verdict carries a reasoning trace and a tip', () => {
    for (const item of ITEMS) {
      const v = classify(item.names[0]);
      assert.equal(v.ok, true, item.names[0]);
      assert.ok(Array.isArray(v.trace) && v.trace.length >= 2, item.names[0]);
      assert.ok(v.tip, item.names[0]);
      assert.ok(v.dispose, item.names[0]);
      assert.ok(v.weight_g > 0, item.names[0]);
    }
  });
});

describe('classify — fuzzy and partial matches', () => {
  it('typo "bateray" still finds battery', () => {
    const v = classify('bateray');
    assert.equal(v.category, 'hazardous');
    assert.ok(v.confidence < 1, 'typo should not claim full confidence');
  });
  it('"glass botle" (typo) -> recyclable glass bottle', () => {
    const v = classify('glass botle');
    assert.equal(v.category, 'recyclable');
    assert.equal(v.item, 'glass bottle');
  });
  it('"banana" alone still matches banana peel', () => {
    const v = classify('banana');
    assert.equal(v.category, 'organic');
  });
});

describe('classify — ambiguity', () => {
  it('"bottle" alone asks a clarifying question', () => {
    const v = classify('bottle');
    assert.equal(v.needsClarification, true);
    assert.ok(v.options.length >= 3);
    assert.match(v.question, /What was in the bottle/);
  });
  it('"box" alone asks which kind', () => {
    const v = classify('box');
    assert.equal(v.needsClarification, true);
  });
  it('"kertas" (Indonesian paper) asks which kind', () => {
    const v = classify('kertas');
    assert.equal(v.needsClarification, true);
  });
});

describe('classify — unknown items', () => {
  it('unknown item is honest, not invented', () => {
    const v = classify('quantum flux capacitor');
    assert.equal(v.unknown, true);
    assert.equal(v.category, 'residual', 'safest bin when unknown');
    assert.match(v.message, /don't know/);
  });
  it('empty input asks for an item', () => {
    const v = classify('   ');
    assert.equal(v.unknown, true);
  });
});
