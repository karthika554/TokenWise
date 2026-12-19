
import { describe, it, expect } from 'vitest';
import { calculate, tokenCost } from './costEngine';
import { models } from '../data/models';
import type { Workload } from '../types';

const sample: Workload = {
  id: 'x',
  provider: 'OpenAI',
  modelId: 'gpt-6.3-astra',
  monthlyRequests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  task: 'Chat',
  quality: 'Good enough',
  repeatedInputShare: 50,
  batchShare: 50
};

describe('TokenWise cost engine', () => {
  it('calculates per-million token pricing correctly', () => {
    expect(tokenCost(1_000_000, 1_000_000, models[0])).toBe(48);
  });

  it('returns zero for an empty workload array', () => {
    expect(calculate([]).currentSpend).toBe(0);
    expect(calculate([]).optimizedSpend).toBe(0);
  });

  it('never reports optimized spend above current spend', () => {
    const result = calculate([sample]);
    expect(result.optimizedSpend).toBeLessThanOrEqual(result.currentSpend);
  });

  it('keeps total lever savings equal to monthly savings', () => {
    const result = calculate([sample]);
    const total = result.levers.reduce((sum, lever) => sum + lever.savings, 0);
    expect(total).toBeCloseTo(result.monthlySavings, 8);
  });

  it('does not route frontier workloads below tier 3', () => {
    const result = calculate([{ ...sample, quality: 'Must stay frontier' }]);
    expect(result.lines[0].recommended.tier).toBe(3);
  });

  it('does not route good-enough workloads below tier 2', () => {
    const result = calculate([{ ...sample, quality: 'Good enough' }]);
    expect(result.lines[0].recommended.tier).toBeGreaterThanOrEqual(2);
  });

  it('does not route cheapest workloads below tier 1', () => {
    const result = calculate([{ ...sample, quality: 'Cheapest that works' }]);
    expect(result.lines[0].recommended.tier).toBeGreaterThanOrEqual(1);
  });

  it('does not apply caching savings when repeated input share is zero', () => {
    const result = calculate([{ ...sample, repeatedInputShare: 0 }]);
    expect(result.lines[0].levers[1].savings).toBe(0);
  });

  it('does not apply batch savings when batch share is zero', () => {
    const result = calculate([{ ...sample, batchShare: 0 }]);
    expect(result.lines[0].levers[2].savings).toBe(0);
  });

  it('never produces negative optimized spend', () => {
    const result = calculate([
      { ...sample, repeatedInputShare: 100, batchShare: 100 }
    ]);
    expect(result.optimizedSpend).toBeGreaterThanOrEqual(0);
  });

  it('caps capacity discount at 20%', () => {
    const withoutDiscount = calculate([sample], models, 0);
    const withExcessDiscount = calculate([sample], models, 0.8);

    const beforeCapacity = withoutDiscount.optimizedSpend;
    const afterCapacity = withExcessDiscount.optimizedSpend;

    expect(afterCapacity).toBeCloseTo(beforeCapacity * 0.8, 8);
  });

  it('rejects an invalid model ID', () => {
    expect(() =>
      calculate([{ ...sample, modelId: 'invalid-model' }])
    ).toThrow('Unknown model ID');
  });

  it('rejects a model from a different provider', () => {
    expect(() =>
      calculate([{ ...sample, provider: 'Anthropic' }])
    ).toThrow('does not belong');
  });

  it('does not produce negative savings for zero-token workloads', () => {
    const result = calculate([
      { ...sample, inputTokens: 0, outputTokens: 0 }
    ]);
    expect(result.monthlySavings).toBe(0);
  });
});
