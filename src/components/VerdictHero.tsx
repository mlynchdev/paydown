import type { ComparisonResult, ScenarioInput } from "../types";
import { formatCurrency, formatMonths, formatPercent } from "../utils/formatters";

interface VerdictHeroProps {
  result: ComparisonResult;
  input?: ScenarioInput | null;
}

function getHorizonYears(result: ComparisonResult) {
  const months = Math.max(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  );
  return Math.round(months / 12);
}

function getDebtFreeMessage(result: ComparisonResult) {
  const debtFirstPaid = result.debtFirst.finalDebtBalance <= 0.01;
  const investFirstPaid = result.investFirst.finalDebtBalance <= 0.01;

  if (debtFirstPaid && investFirstPaid) {
    const delta =
      result.investFirst.monthsToPayOffDebt - result.debtFirst.monthsToPayOffDebt;
    return {
      label: delta >= 0 ? "Debt-free sooner" : "Debt-free later",
      value: formatMonths(Math.abs(delta)),
    };
  }

  if (debtFirstPaid && !investFirstPaid) {
    return {
      label: "Debt-first payoff",
      value: formatMonths(result.debtFirst.monthsToPayOffDebt),
    };
  }

  if (!debtFirstPaid && investFirstPaid) {
    return {
      label: "Balanced payoff",
      value: formatMonths(result.investFirst.monthsToPayOffDebt),
    };
  }

  return {
    label: "Debt-free outcome",
    value: "Neither within horizon",
  };
}

export function VerdictHero({ result, input }: VerdictHeroProps) {
  const horizonYears = getHorizonYears(result);
  const winnerLabel =
    result.winner === "tie"
      ? "Too close to call"
      : result.winner === "debtFirst"
        ? "Debt-first wins"
        : "Balanced wins";

  const interestDelta =
    result.investFirst.totalInterestPaid - result.debtFirst.totalInterestPaid;
  const interestLabel =
    interestDelta >= 0 ? "Interest avoided" : "Interest premium";

  const debtFree = getDebtFreeMessage(result);
  const totalMonthlyBudget = input
    ? input.allocation.extraDebtPayment + input.allocation.monthlyInvestment
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-[0.35em] text-muted">
          Verdict
        </span>
        <h2 className="text-3xl md:text-4xl font-display text-white">
          {winnerLabel}
          {result.winner !== "tie" && (
            <span className="text-amber-300"> by {formatCurrency(result.netWorthDifference)}</span>
          )}
        </h2>
        <p className="text-muted max-w-2xl">
          Over {horizonYears} years, the spread between guaranteed debt cost and
          expected market return compounds into a decisive gap.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="surface-soft rounded-xl p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-2">
            Net worth edge
          </p>
          <p className="text-2xl font-semibold text-white">
            {formatCurrency(result.netWorthDifference)}
          </p>
          <p className="text-sm text-muted">
            {result.winner === "debtFirst"
              ? "Debt-first advantage"
              : result.winner === "investFirst"
                ? "Balanced advantage"
                : "Essentially tied"}
          </p>
        </div>

        <div className="surface-soft rounded-xl p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-2">
            {interestLabel}
          </p>
          <p className="text-2xl font-semibold text-amber-200">
            {formatCurrency(Math.abs(interestDelta))}
          </p>
          <p className="text-sm text-muted">
            Total interest cost difference
          </p>
        </div>

        <div className="surface-soft rounded-xl p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-2">
            {debtFree.label}
          </p>
          <p className="text-2xl font-semibold text-teal-200">
            {debtFree.value}
          </p>
          <p className="text-sm text-muted">
            Speed to zero balance
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <span className="px-3 py-1 rounded-full border border-slate-700 text-xs text-slate-300">
          Guaranteed APR{input ? `: ${formatPercent(input.debt.annualInterestRate, 2)}` : ""}
        </span>
        <span className="px-3 py-1 rounded-full border border-slate-700 text-xs text-slate-300">
          Expected return{input ? `: ${formatPercent(input.investment.expectedAnnualReturn, 2)}` : ""}
        </span>
        {totalMonthlyBudget !== null && (
          <span className="px-3 py-1 rounded-full border border-slate-700 text-xs text-slate-300">
            Monthly budget: {formatCurrency(totalMonthlyBudget)}
          </span>
        )}
      </div>
    </div>
  );
}
