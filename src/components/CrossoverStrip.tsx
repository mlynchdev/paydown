import type { ComparisonResult } from "../types";
import { formatMonths } from "../utils/formatters";

interface CrossoverStripProps {
  result: ComparisonResult;
}

function findCrossoverMonth(result: ComparisonResult) {
  const maxMonths = Math.min(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  );

  for (let month = 0; month < maxMonths; month++) {
    const debtFirst = result.debtFirst.timeline[month];
    const investFirst = result.investFirst.timeline[month];
    if (!debtFirst || !investFirst) continue;
    if (debtFirst.netWorth >= investFirst.netWorth) {
      return month;
    }
  }

  return null;
}

export function CrossoverStrip({ result }: CrossoverStripProps) {
  const crossoverMonth = findCrossoverMonth(result);
  const totalMonths = Math.min(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  ) - 1;

  const percent = crossoverMonth !== null && totalMonths > 0
    ? (crossoverMonth / totalMonths) * 100
    : 100;

  return (
    <div className="surface-card rounded-2xl p-5 space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          Crossover Moment
        </p>
        <h3 className="text-lg font-semibold text-white">
          {crossoverMonth !== null
            ? `Debt-first catches up in ${formatMonths(crossoverMonth)}`
            : "No crossover within the horizon"}
        </h3>
        <p className="text-sm text-muted">
          The month where debt-first net worth overtakes the balanced allocation.
        </p>
      </div>

      <div className="relative h-2 rounded-full bg-slate-800">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-teal-400"
          style={{ width: `${percent}%` }}
        />
        {crossoverMonth !== null && (
          <span
            className="absolute -top-2 h-4 w-4 rounded-full bg-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.6)]"
            style={{ left: `calc(${percent}% - 8px)` }}
          />
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-muted">
        <span>Start</span>
        <span>{formatMonths(totalMonths)}</span>
      </div>
    </div>
  );
}
