import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ComparisonResult } from "../types";
import { formatCurrency } from "../utils/formatters";

interface DebtChartProps {
  result: ComparisonResult;
}

interface ChartDataPoint {
  year: number;
  debtFirstDebt: number;
  balancedDebt: number;
}

interface TooltipPayloadItem {
  value: number;
  dataKey: string;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
      <p className="font-medium text-gray-900 mb-2">Year {label}</p>
      {payload.map((entry) => (
        <p
          key={entry.dataKey}
          style={{ color: entry.color }}
          className="text-sm"
        >
          {entry.dataKey === "debtFirstDebt" ? "All to Debt" : "Your Allocation"}:{" "}
          {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

function formatYAxis(value: number) {
  if (value === 0) return "$0";
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(0)}k`;
  }
  return formatCurrency(value);
}

export function DebtChart({ result }: DebtChartProps) {
  const chartData: ChartDataPoint[] = [];

  const maxMonths = Math.max(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  );

  for (let month = 0; month < maxMonths; month += 12) {
    const debtFirstSnapshot = result.debtFirst.timeline[month];
    const balancedSnapshot = result.investFirst.timeline[month];

    if (debtFirstSnapshot && balancedSnapshot) {
      chartData.push({
        year: month / 12,
        debtFirstDebt: Math.round(debtFirstSnapshot.debtBalance),
        balancedDebt: Math.round(balancedSnapshot.debtBalance),
      });
    }
  }

  // Add final point if not already at a year boundary
  const lastMonth = maxMonths - 1;
  if (lastMonth % 12 !== 0) {
    const debtFirstFinal = result.debtFirst.timeline[lastMonth];
    const balancedFinal = result.investFirst.timeline[lastMonth];

    if (debtFirstFinal && balancedFinal) {
      chartData.push({
        year: lastMonth / 12,
        debtFirstDebt: Math.round(debtFirstFinal.debtBalance),
        balancedDebt: Math.round(balancedFinal.debtBalance),
      });
    }
  }

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="year"
            tickFormatter={(value) => `Y${value}`}
            stroke="#6b7280"
          />
          <YAxis tickFormatter={formatYAxis} stroke="#6b7280" />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) =>
              value === "debtFirstDebt" ? "All to Debt First" : "Your Allocation"
            }
          />
          <Line
            type="monotone"
            dataKey="debtFirstDebt"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="balancedDebt"
            stroke="#16a34a"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
