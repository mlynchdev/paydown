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

interface ComparisonChartProps {
  result: ComparisonResult;
}

interface ChartDataPoint {
  year: number;
  debtFirst: number;
  investFirst: number;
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
    <div className="bg-slate-950/90 p-3 border border-slate-700 rounded-lg shadow-lg">
      <p className="font-medium text-slate-100 mb-2">Year {label}</p>
      {payload.map((entry) => (
        <p
          key={entry.dataKey}
          style={{ color: entry.color }}
          className="text-sm"
        >
          {entry.dataKey === "debtFirst" ? "Debt-first" : "Balanced"}:{" "}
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

export function ComparisonChart({ result }: ComparisonChartProps) {
  // Convert monthly data to yearly for cleaner visualization
  const chartData: ChartDataPoint[] = [];

  const maxMonths = Math.max(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  );

  for (let month = 0; month < maxMonths; month += 12) {
    const debtFirstSnapshot = result.debtFirst.timeline[month];
    const investFirstSnapshot = result.investFirst.timeline[month];

    if (debtFirstSnapshot && investFirstSnapshot) {
      chartData.push({
        year: month / 12,
        debtFirst: Math.round(debtFirstSnapshot.netWorth),
        investFirst: Math.round(investFirstSnapshot.netWorth),
      });
    }
  }

  // Add final point if not already at a year boundary
  const lastMonth = maxMonths - 1;
  if (lastMonth % 12 !== 0) {
    const debtFirstFinal = result.debtFirst.timeline[lastMonth];
    const investFirstFinal = result.investFirst.timeline[lastMonth];

    if (debtFirstFinal && investFirstFinal) {
      chartData.push({
        year: lastMonth / 12,
        debtFirst: Math.round(debtFirstFinal.netWorth),
        investFirst: Math.round(investFirstFinal.netWorth),
      });
    }
  }

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="#1f2937" />
          <XAxis
            dataKey="year"
            tickFormatter={(value) => `Y${value}`}
            stroke="#94a3b8"
          />
          <YAxis tickFormatter={formatYAxis} stroke="#94a3b8" />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) =>
              value === "debtFirst" ? "Debt-first" : "Balanced allocation"
            }
          />
          <Line
            type="monotone"
            dataKey="debtFirst"
            stroke="#f97316"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="investFirst"
            stroke="#14b8a6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
