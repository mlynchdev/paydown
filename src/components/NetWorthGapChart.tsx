import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { ComparisonResult } from "../types";
import { formatCurrency } from "../utils/formatters";

interface NetWorthGapChartProps {
  result: ComparisonResult;
}

interface ChartPoint {
  month: number;
  gap: number;
}

interface TooltipPayloadItem {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length || label === undefined) return null;

  return (
    <div className="bg-slate-950/90 p-3 border border-slate-700 rounded-lg shadow-lg">
      <p className="text-sm text-slate-200 mb-1">Month {label}</p>
      <p className="text-sm text-amber-200 font-medium">
        Gap: {formatCurrency(payload[0].value)}
      </p>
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

export function NetWorthGapChart({ result }: NetWorthGapChartProps) {
  const chartData: ChartPoint[] = [];
  const maxMonths = Math.min(
    result.debtFirst.timeline.length,
    result.investFirst.timeline.length
  );

  for (let month = 0; month < maxMonths; month += 6) {
    const debtFirst = result.debtFirst.timeline[month];
    const investFirst = result.investFirst.timeline[month];
    if (debtFirst && investFirst) {
      chartData.push({
        month,
        gap: Math.round(debtFirst.netWorth - investFirst.netWorth),
      });
    }
  }

  const lastMonth = maxMonths - 1;
  if (lastMonth % 6 !== 0) {
    const debtFirst = result.debtFirst.timeline[lastMonth];
    const investFirst = result.investFirst.timeline[lastMonth];
    if (debtFirst && investFirst) {
      chartData.push({
        month: lastMonth,
        gap: Math.round(debtFirst.netWorth - investFirst.netWorth),
      });
    }
  }

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gapFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#1f2937" />
          <XAxis
            dataKey="month"
            tickFormatter={(value) => `M${value}`}
            stroke="#94a3b8"
          />
          <YAxis tickFormatter={formatYAxis} stroke="#94a3b8" />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
          <Area
            type="monotone"
            dataKey="gap"
            stroke="#fbbf24"
            strokeWidth={2}
            fill="url(#gapFill)"
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
