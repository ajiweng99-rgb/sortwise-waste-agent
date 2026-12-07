// SortWise weekly report — pure functions over the household log.
//
// The log is a list of entries: { item, category, weight_g, at }.
// The report answers one question: how much of this week's waste did you
// keep out of landfill?

const DIVERTED = new Set(['recyclable', 'organic', 'hazardous', 'ewaste']);

export function computeReport(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const total = list.length;
  const byCategory = {};
  let weightTotal = 0;
  let weightDiverted = 0;

  for (const e of list) {
    const cat = e.category || 'residual';
    byCategory[cat] = (byCategory[cat] || 0) + 1;
    const w = typeof e.weight_g === 'number' ? e.weight_g : 50;
    weightTotal += w;
    if (DIVERTED.has(cat)) weightDiverted += w;
  }

  const diverted = list.filter((e) => DIVERTED.has(e.category || 'residual')).length;
  const diversionRate = total === 0 ? 0 : Math.round((diverted / total) * 100);
  const weightRate = weightTotal === 0 ? 0 : Math.round((weightDiverted / weightTotal) * 100);

  const grade =
    total === 0
      ? '—'
      : diversionRate >= 80
        ? 'A — landfill-light!'
        : diversionRate >= 60
          ? 'B — solid sorting'
          : diversionRate >= 40
            ? 'C — getting there'
            : 'D — most of it still lands in landfill';

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  return {
    total,
    diverted,
    landfill: total - diverted,
    diversionRate,
    weightTotal_g: weightTotal,
    weightDiverted_g: weightDiverted,
    weightRate,
    grade,
    byCategory,
    topCategory: topCategory ? topCategory[0] : null,
    tip:
      total === 0
        ? 'Log your first item — ask the agent about anything you are about to throw away.'
        : (byCategory.residual || 0) >= 3
          ? 'Your residual bin is the biggest pile. Check the tips on each verdict card — most residual items have a reusable swap.'
          : diversionRate >= 80
            ? 'Excellent — keep it up. Next level: cut the items before they exist (refills, bulk, no sachets).'
            : 'Good progress. The biggest win is usually food scraps → compost, and bottles/cans → recycling.',
  };
}
