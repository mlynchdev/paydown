import type { ComparisonResult, ScenarioResult } from "../types";
import { formatCurrency, formatMonths } from "../utils/formatters";

interface ScenarioSummaryProps {
  result: ComparisonResult;
}

interface ScenarioCardProps {
  title: string;
  scenario: ScenarioResult;
  isWinner: boolean;
  color: "blue" | "green";
}

function ScenarioCard({ title, scenario, isWinner, color }: ScenarioCardProps) {
  const borderColor = color === "blue" ? "border-blue-500" : "border-green-500";
  const bgColor = color === "blue" ? "bg-blue-50" : "bg-green-50";
  const textColor = color === "blue" ? "text-blue-700" : "text-green-700";

  return (
    <div
      className={`rounded-lg border-2 ${isWinner ? borderColor : "border-gray-200"} ${isWinner ? bgColor : "bg-white"} p-4`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className={`font-semibold ${isWinner ? textColor : "text-gray-900"}`}>
          {title}
        </h3>
        {isWinner && (
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${color === "blue" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
          >
            Winner
          </span>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600 text-sm">Final Net Worth</span>
          <span className="font-medium text-gray-900">
            {formatCurrency(scenario.finalNetWorth)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600 text-sm">Total Interest Paid</span>
          <span className="font-medium text-red-600">
            {formatCurrency(scenario.totalInterestPaid)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600 text-sm">Time to Pay Off Debt</span>
          <span className="font-medium text-gray-900">
            {scenario.finalDebtBalance > 0
              ? "Not paid off"
              : formatMonths(scenario.monthsToPayOffDebt)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600 text-sm">Final Investments</span>
          <span className="font-medium text-gray-900">
            {formatCurrency(scenario.finalInvestmentBalance)}
          </span>
        </div>

        {scenario.finalDebtBalance > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600 text-sm">Remaining Debt</span>
            <span className="font-medium text-red-600">
              {formatCurrency(scenario.finalDebtBalance)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ScenarioSummary({ result }: ScenarioSummaryProps) {
  const winnerText =
    result.winner === "tie"
      ? "Both strategies result in approximately the same outcome."
      : result.winner === "debtFirst"
        ? `Paying off debt first results in ${formatCurrency(result.netWorthDifference)} more net worth.`
        : `Your balanced allocation results in ${formatCurrency(result.netWorthDifference)} more net worth.`;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ScenarioCard
          title="All to Debt First"
          scenario={result.debtFirst}
          isWinner={result.winner === "debtFirst"}
          color="blue"
        />
        <ScenarioCard
          title="Your Allocation"
          scenario={result.investFirst}
          isWinner={result.winner === "investFirst"}
          color="green"
        />
      </div>

      <div
        className={`p-4 rounded-lg ${result.winner === "tie" ? "bg-gray-100" : result.winner === "debtFirst" ? "bg-blue-100" : "bg-green-100"}`}
      >
        <p
          className={`text-center font-medium ${result.winner === "tie" ? "text-gray-800" : result.winner === "debtFirst" ? "text-blue-800" : "text-green-800"}`}
        >
          {winnerText}
        </p>
      </div>
    </div>
  );
}
