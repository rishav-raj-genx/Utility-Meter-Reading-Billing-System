import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBill } from '../utils/billingEngine.js';

const domesticSlab = {
  fixedCharge: 50,
  slabs: [
    { minUnit: 0, maxUnit: 100, ratePerUnit: 3.5 },
    { minUnit: 100, maxUnit: 300, ratePerUnit: 5.0 },
    { minUnit: 300, maxUnit: 10000, ratePerUnit: 7.5 },
  ],
};

describe('calculateBill', () => {
  it('computes single-slab domestic bill accurately', () => {
    const result = calculateBill(500, 580, domesticSlab);
    assert.equal(result.unitsConsumed, 80);
    assert.equal(result.fixedCharge, 50);
    assert.equal(result.slabBreakdown.length, 1);
    assert.equal(result.slabBreakdown[0].amount, 280);
    assert.equal(result.subtotal, 330);
    assert.equal(result.totalAmount, 330);
    assert.ok(result.dueDate instanceof Date);
  });

  it('splits consumption accurately across multiple unsorted tariff slabs', () => {
    const unsortedSlab = {
      fixedCharge: 100,
      slabs: [
        { minUnit: 300, maxUnit: 1000, ratePerUnit: 8.0 },
        { minUnit: 0, maxUnit: 100, ratePerUnit: 4.0 },
        { minUnit: 100, maxUnit: 300, ratePerUnit: 6.0 },
      ],
    };

    const result = calculateBill(1000, 1350, unsortedSlab);
    assert.equal(result.unitsConsumed, 350);
    assert.equal(result.slabBreakdown.length, 3);
    assert.deepEqual(
      result.slabBreakdown.map((item) => item.units),
      [100, 200, 50]
    );
    // 100*4 + 200*6 + 50*8 + 100 fixed = 400 + 1200 + 400 + 100 = 2100
    assert.equal(result.subtotal, 2100);
    assert.equal(result.totalAmount, 2100);
  });

  it('charges only fixedCharge when consumption is zero units', () => {
    const result = calculateBill(250, 250, domesticSlab);
    assert.equal(result.unitsConsumed, 0);
    assert.equal(result.slabBreakdown.length, 0);
    assert.equal(result.subtotal, 50);
  });
});
