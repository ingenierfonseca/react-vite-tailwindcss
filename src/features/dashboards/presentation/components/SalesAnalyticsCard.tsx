import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ArrowRight } from "lucide-react";

export interface SalesMonthlyPoint {
  month: string;
  onlineSales: number;
  inStoreSales: number;
  projectedSales: number;
}

const DEFAULT_DATA: SalesMonthlyPoint[] = [
  { month: "Jan", onlineSales: 1010, inStoreSales: 0, projectedSales: 1010 },
  { month: "Feb", onlineSales: 1120, inStoreSales: 0, projectedSales: 1120 },
  { month: "Mar", onlineSales: 1125, inStoreSales: 0, projectedSales: 3140 },
  { month: "Apr", onlineSales: 1190, inStoreSales: 0, projectedSales: 2835 },
  { month: "May", onlineSales: 1150, inStoreSales: 0, projectedSales: 2690 },
  { month: "Jun", onlineSales: 1245, inStoreSales: 0, projectedSales: 3090 },
  { month: "Jul", onlineSales: 1190, inStoreSales: 0, projectedSales: 2965 },
  { month: "Aug", onlineSales: 1090, inStoreSales: 0, projectedSales: 3485 },
  { month: "Sep", onlineSales: 1010, inStoreSales: 0, projectedSales: 2625 },
  { month: "Oct", onlineSales: 1105, inStoreSales: 0, projectedSales: 3450 },
  { month: "Nov", onlineSales: 1125, inStoreSales: 0, projectedSales: 3155 },
  { month: "Dec", onlineSales: 1075, inStoreSales: 0, projectedSales: 3115 },
];

interface SalesAnalyticsCardProps {
  data?: SalesMonthlyPoint[];
  onViewReports?: () => void;
}

export function SalesAnalyticsCard({
  data = DEFAULT_DATA,
  onViewReports,
}: SalesAnalyticsCardProps) {
  return (
    <section className="w-full rounded-xl border border-slate-100 bg-white p-6 shadow-xs">
      {/* Cabecera */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink">Sales Analytics</h2>

        <button
          type="button"
          onClick={onViewReports}
          className="inline-flex items-center gap-1.5 border-b border-slate-700 pb-0.5 text-sm font-medium text-ink transition-opacity hover:opacity-75"
        >
          <span>View Reports</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Leyenda centrada */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-6 text-xs text-ink-muted">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7343]" />
          <span>Online Sales</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#eceef2]" />
          <span>In-store Sales</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border-2 border-[#68b972] bg-white" />
          <span>Projected Sales</span>
        </div>
      </div>

      {/* Gráfico */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#eef1f5"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              dy={10}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <YAxis
              domain={[0, 3500]}
              ticks={[0, 500, 1000, 1500, 2000, 2500, 3000, 3500]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "rgba(148, 163, 184, 0.08)" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
            />

            <Bar
              dataKey="onlineSales"
              name="Online Sales"
              stackId="sales"
              fill="#ff7343"
              barSize={24}
            />

            <Bar
              dataKey="inStoreSales"
              name="In-store Sales"
              stackId="sales"
              fill="#eceef2"
              barSize={24}
              radius={[3, 3, 0, 0]}
            />

            <Line
              type="monotone"
              dataKey="projectedSales"
              name="Projected Sales"
              stroke="#68b972"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={{
                r: 4,
                fill: "#ffffff",
                stroke: "#68b972",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5,
                fill: "#ffffff",
                stroke: "#68b972",
                strokeWidth: 2.5,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}