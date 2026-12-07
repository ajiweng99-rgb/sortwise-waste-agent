import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeReport } from '../src/report.js';

describe('computeReport', () => {
  it('empty log reports zero, not a crash', () => {
    const r = computeReport([]);
    assert.equal(r.total, 0);
    assert.equal(r.diversionRate, 0);
    assert.equal(r.grade, '—');
  });
  it('counts diversion correctly', () => {
    const r = computeReport([
      { item: 'banana peel', category: 'organic', weight_g: 40 },
      { item: 'plastic bottle', category: 'recyclable', weight_g: 30 },
      { item: 'pizza box', category: 'residual', weight_g: 150 },
      { item: 'battery', category: 'hazardous', weight_g: 25 },
    ]);
    assert.equal(r.total, 4);
    assert.equal(r.diverted, 3);
    assert.equal(r.landfill, 1);
    assert.equal(r.diversionRate, 75);
    assert.equal(r.weightTotal_g, 245);
    assert.equal(r.weightDiverted_g, 95);
    assert.match(r.grade, /^B/);
    assert.equal(r.byCategory.organic, 1);
    assert.equal(r.byCategory.residual, 1);
  });
  it('all-landfill week scores D', () => {
    const r = computeReport([
      { item: 'pizza box', category: 'residual', weight_g: 150 },
      { item: 'styrofoam', category: 'residual', weight_g: 20 },
    ]);
    assert.equal(r.diversionRate, 0);
    assert.match(r.grade, /^D/);
  });
  it('perfect week scores A', () => {
    const r = computeReport([
      { item: 'banana peel', category: 'organic', weight_g: 40 },
      { item: 'glass bottle', category: 'recyclable', weight_g: 250 },
    ]);
    assert.equal(r.diversionRate, 100);
    assert.match(r.grade, /^A/);
  });
  it('handles missing weight and category gracefully', () => {
    const r = computeReport([{ item: 'mystery thing' }]);
    assert.equal(r.total, 1);
    assert.equal(r.landfill, 1);
  });
});
