
import type { Analysis, LineResult, Model, Workload, Lever } from '../types';
import { models, qualityTier } from '../data/models';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

export function tokenCost(input: number, output: number, model: Model): number {
  return (
    clamp(input, 0, Number.MAX_SAFE_INTEGER) * model.input +
    clamp(output, 0, Number.MAX_SAFE_INTEGER) * model.output
  ) / 1_000_000;
}

export function calculate(
  workloads: Workload[],
  catalog: Model[] = models,
  capacityDiscount = 0.2
): Analysis {
  const lines: LineResult[] = workloads.map((workload) => {
    const current = catalog.find((model) => model.id === workload.modelId);

    if (!current) {
      throw new Error(`Unknown model ID: ${workload.modelId}`);
    }

    if (current.provider !== workload.provider) {
      throw new Error(`Model ${current.name} does not belong to ${workload.provider}`);
    }

    const eligible = catalog.filter(
      (model) => model.tier >= qualityTier(workload.quality)
    );

    const options = [...eligible]
      .sort(
        (a, b) =>
          tokenCost(workload.inputTokens, workload.outputTokens, a) -
          tokenCost(workload.inputTokens, workload.outputTokens, b)
      )
      .slice(0, 3);

    const recommended = options[0] ?? current;

    const requests = clamp(workload.monthlyRequests, 0, Number.MAX_SAFE_INTEGER);
    const inputTokens = requests * clamp(workload.inputTokens, 0, Number.MAX_SAFE_INTEGER);
    const outputTokens = requests * clamp(workload.outputTokens, 0, Number.MAX_SAFE_INTEGER);

    const currentCost = tokenCost(inputTokens, outputTokens, current);
    const routedCost = tokenCost(inputTokens, outputTokens, recommended);

    // Lever 1: model routing
    const routingSavings = Math.max(0, currentCost - routedCost);

    // Lever 2: cached input tokens only
    const repeatedShare = clamp(workload.repeatedInputShare, 0, 100) / 100;
    const cachedInputTokens = inputTokens * repeatedShare;

    const cachedRate = Math.min(
      recommended.input,
      recommended.cachedInput ?? recommended.input * 0.1
    );

    const cacheSavings =
      cachedInputTokens * (recommended.input - cachedRate) / 1_000_000;

    const afterCache = Math.max(0, routedCost - cacheSavings);

    // Lever 3: batch discount on eligible volume
    const batchShare = clamp(workload.batchShare, 0, 100) / 100;
    const batchDiscount = clamp(recommended.batchDiscount ?? 0, 0, 1);

    const batchSavings = afterCache * batchShare * batchDiscount;
    const afterBatch = Math.max(0, afterCache - batchSavings);

    // Lever 4: illustrative capacity discount, capped at 20%
    const appliedCapacityDiscount = clamp(capacityDiscount, 0, 0.2);
    const capacitySavings = afterBatch * appliedCapacityDiscount;

    const optimizedCost = Math.max(0, afterBatch - capacitySavings);

    const levers: Lever[] = [
      {
        name: 'Model routing',
        savings: routingSavings,
        detail: `Estimated savings from routing to ${recommended.name}.`
      },
      {
        name: 'Prompt caching',
        savings: cacheSavings,
        detail: `Estimated cached-input savings on ${repeatedShare * 100}% of input tokens.`
      },
      {
        name: 'Batch processing',
        savings: batchSavings,
        detail: `Illustrative batch savings on ${batchShare * 100}% of spend.`
      },
      {
        name: 'Committed capacity',
        savings: capacitySavings,
        detail: `Illustrative ${(appliedCapacityDiscount * 100).toFixed(0)}% capacity discount assumption.`
      }
    ];

    return {
      workload,
      currentCost,
      optimizedCost,
      recommended,
      options,
      levers
    };
  });

  const currentSpend = lines.reduce((sum, line) => sum + line.currentCost, 0);
  const optimizedSpend = lines.reduce((sum, line) => sum + line.optimizedCost, 0);
  const monthlySavings = Math.max(0, currentSpend - optimizedSpend);

  const leverNames = [
    'Model routing',
    'Prompt caching',
    'Batch processing',
    'Committed capacity'
  ];

  const levers: Lever[] = leverNames.map((name) => ({
    name,
    savings: lines.reduce(
      (sum, line) =>
        sum + (line.levers.find((lever) => lever.name === name)?.savings ?? 0),
      0
    ),
    detail: 'Estimated savings; assumptions apply.'
  }));

  return {
    currentSpend,
    optimizedSpend,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercent: currentSpend
      ? (monthlySavings / currentSpend) * 100
      : 0,
    lines,
    levers
  };
}
