import { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  ReferenceLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { TrendingUp } from "lucide-react";

export interface ProductionMonthPoint {
  month: string;
  providerProduction: number;
  dentistAverage: number;
  monthlyGoal?: number;
}

interface ProductionTrendCardProps {
  providerName?: string;
  subtitle?: string;
  totalProductionText?: string;
  bestMonthText?: string;
  bestMonthLabel?: string;
  growthText?: string;
  monthlyGoal?: number;
  data?: ProductionMonthPoint[];
}

const DEFAULT_DATA: ProductionMonthPoint[] = [
  { month: "Dec", providerProduction: 54000, dentistAverage: 27800 },
  { month: "Jan", providerProduction: 56670, dentistAverage: 29512 },
  { month: "Feb", providerProduction: 62500, dentistAverage: 31200 },
  { month: "Mar", providerProduction: 64200, dentistAverage: 34500 },
  { month: "Apr", providerProduction: 69100, dentistAverage: 33800 },
  { month: "May", providerProduction: 66500, dentistAverage: 34800 },
  { month: "Jun", providerProduction: 66300, dentistAverage: 33100 },
  { month: "Jul", providerProduction: 58400, dentistAverage: 31500 },
  { month: "Aug", providerProduction: 63800, dentistAverage: 34400 },
  { month: "Sep", providerProduction: 67200, dentistAverage: 36200 },
  { month: "Oct", providerProduction: 74600, dentistAverage: 39100 },
  { month: "Nov*", providerProduction: 58200, dentistAverage: 30900 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ProductionMonthPoint;
  }>;
  label?: string;
  providerName: string;
  monthlyGoal: number;
}

function ProductionTooltip({
  active,
  payload,
  label,
  providerName,
  monthlyGoal,
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const point = payload[0].payload;
  const formatCurrency = (n: number) =>
    `$${Math.round(n).toLocaleString("en-US")}`;

  return (
    <div className="min-w-52 overflow-hidden rounded-lg border-border bg-white shadow-md">
      <div className="border-b border-slate-100 bg-slate-50/70 px-3.5 py-2 text-xs font-medium text-ink-muted">
        {label}
      </div>

      <div className="space-y-2.5 p-3.5 text-xs">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-ink-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
            <span>{providerName}:</span>
          </div>
          <span className="font-semibold text-ink">
            {formatCurrency(point.providerProduction)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-ink-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            <span>Dentist average:</span>
          </div>
          <span className="font-semibold text-ink">
            {formatCurrency(point.dentistAverage)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-ink-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-700" />
            <span>Monthly goal:</span>
          </div>
          <span className="font-semibold text-ink">
            {formatCurrency(point.monthlyGoal ?? monthlyGoal)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProductionTrendCard({
  providerName = "Dr. Marsh",
  subtitle = "Last 12 months · November to date",
  totalProductionText = "$756.7k",
  bestMonthText = "$74.6k",
  bestMonthLabel = "Oct",
  growthText = "+37.5%",
  monthlyGoal = 72000,
  data = DEFAULT_DATA,
}: ProductionTrendCardProps) {
  const [mode, setMode] = useState<"focus" | "all">("focus");

  const activeSeriesLabel = mode === "focus" ? providerName : "All dentists";

  return (
    <section className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      {/* Encabezado + Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-border bg-slate-50 text-ink-muted">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-ink">
              Production trend
            </h2>
            <p className="text-xs text-ink-muted">{subtitle}</p>
          </div>
        </div>

        <div className="inline-flex rounded-full bg-stone-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("focus")}
            className={`rounded-full px-3.5 py-1.5 transition-colors ${
              mode === "focus"
                ? "bg-slate-900 text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => setMode("all")}
            className={`rounded-full px-3.5 py-1.5 transition-colors ${
              mode === "all"
                ? "bg-slate-900 text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            All dentists
          </button>
        </div>
      </div>

      {/* KPIs superiores */}
      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div>
          <p className="text-xs text-ink-muted">12-month production</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
            {totalProductionText}
          </p>
        </div>

        <div>
          <p className="text-xs text-ink-muted">Best month</p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold tracking-tight text-ink">
              {bestMonthText}
            </span>
            <span className="text-xs text-ink-muted">{bestMonthLabel}</span>
          </div>
        </div>

        <div>
          <p className="text-xs text-ink-muted">Dec → Oct growth</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-emerald-600">
            {growthText}
          </p>
        </div>
      </div>

      {/* Gráfico principal */}
      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 14, right: 12, left: -12, bottom: 4 }}
          >
            <defs>
              <linearGradient id="productionAreaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity={0.14} />
                <stop offset="100%" stopColor="#0d9488" stopOpacity={0.01} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#e2e8f0"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              dy={10}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <YAxis
              domain={[0, 80000]}
              ticks={[0, 20000, 40000, 60000, 80000]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value: number) => `$${value / 1000}k`}
            />

            <Tooltip
              cursor={{
                stroke: "#94a3b8",
                strokeWidth: 1,
                strokeDasharray: "3 3",
              }}
              content={
                <ProductionTooltip
                  providerName={activeSeriesLabel}
                  monthlyGoal={monthlyGoal}
                />
              }
            />

            <ReferenceLine
              y={monthlyGoal}
              stroke="#b45309"
              strokeWidth={1.5}
              strokeDasharray="2 3"
            />

            <Line
              type="monotone"
              dataKey="dentistAverage"
              stroke="#64748b"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
              activeDot={{
                r: 4,
                fill: "#64748b",
                stroke: "#ffffff",
                strokeWidth: 1.5,
              }}
            />

            <Area
              type="monotone"
              dataKey="providerProduction"
              stroke="#0d9488"
              strokeWidth={2}
              fill="url(#productionAreaFill)"
              dot={false}
              activeDot={{
                r: 4.5,
                fill: "#0d9488",
                stroke: "#ffffff",
                strokeWidth: 1.5,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Pie / Leyenda inferior */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-teal-600" />
            <span>{activeSeriesLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-4 border-t-2 border-dashed border-slate-500" />
            <span>Dentist average</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-4 border-t-2 border-dotted border-amber-700" />
            <span>
              Monthly goal ${Math.round(monthlyGoal / 1000)}k
            </span>
          </div>
        </div>

        <span className="text-ink-muted">* November to date</span>
      </div>
    </section>
  );
}