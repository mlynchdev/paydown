import type { ComparisonResult } from "../types";
import { formatCurrency, formatMonths } from "../utils/formatters";

interface PayoffTimelineProps {
  result: ComparisonResult;
}

interface TimelineRowProps {
  label: string;
  months: number;
  totalMonths: number;
  paidOff: boolean;
  remainingDebt: number;
  color: string;
}

function TimelineRow({
  label,
  months,
  totalMonths,
  paidOff,
  remainingDebt,
  color,
}: TimelineRowProps) {
  const percent = totalMonths > 0 ? Math.min(100, (months / totalMonths) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-300 font-medium">{label}</span>
        <span className="text-muted">
          {paidOff ? `Debt-free in ${formatMonths(months)}` : `Remaining ${formatCurrency(remainingDebt)}`}
        </span>
      </div>
      <div className="relative h-3 rounded-full bg-slate-800">
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ width: `${percent}%`, background: color }}
        />
        <span
          className="absolute -top-1 h-5 w-5 rounded-full border border-slate-900"
          style={{ left: `calc(${percent}% - 10px)`, background: color }}
        />
      </div>
    </div>
  );
}

export function PayoffTimeline({ result }: PayoffTimelineProps) {
  const totalMonths = Math.min(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  ) - 1;

  const debtFirstPaid = result.debtFirst.finalDebtBalance <= 0.01;
  const investFirstPaid = result.investFirst.finalDebtBalance <= 0.01;

  return (
    <div className="surface-card rounded-2xl p-5 space-y-5">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          Payoff Timeline
        </p>
        <h3 className="text-lg font-semibold text-white">
          How fast the balance hits zero
        </h3>
      </div>

      <TimelineRow
        label="Debt-first"
        months={result.debtFirst.monthsToPayOffDebt}
        totalMonths={totalMonths}
        paidOff={debtFirstPaid}
        remainingDebt={result.debtFirst.finalDebtBalance}
        color="#fb7185"
      />

      <TimelineRow
        label="Balanced allocation"
        months={result.investFirst.monthsToPayOffDebt}
        totalMonths={totalMonths}
        paidOff={investFirstPaid}
        remainingDebt={result.investFirst.finalDebtBalance}
        color="#14b8a6"
      />
    </div>
  );
}
