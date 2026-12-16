import { useMemo } from "react";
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
import type { MonthlyPoint } from "../../domain/MonthlyPoint";
import { formatNumber } from "@/shared/utils/number.util";

interface TrendAnalyticsCardProps {
    providerName?: string;
    title: string;
    subtitle?: string;
    totalProductionText?: string;
    bestMonthText?: string;
    bestMonthLabel?: string;
    growthText?: string;
    monthlyGoal?: number;
    data: MonthlyPoint[];
    prefix: string;
}

interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{
        payload: MonthlyPoint;
    }>;
    label?: string;
    providerName: string;
}

function ProductionTooltip({
    active,
    payload,
    label,
    providerName,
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
                        {formatCurrency(point.count)}
                    </span>
                </div>
            </div>
        </div>
    );
}

export function TrendAnalyticsCard({
    title,
    subtitle,
    monthlyGoal = 72000,
    data,
    prefix
}: TrendAnalyticsCardProps) {

    const best = data.reduce<MonthlyPoint | null>(
        (max, current) =>
            !max || current.count > max.count ? current : max,
        {
            month: '',
            count: 0
        }
    );
    const total = data.reduce((sum, x) => sum + x.count, 0);

    const getChartTicks = (maxValue: number, steps = 4) => {
        const interval = Math.ceil(maxValue / steps / 100) * 100;

        return Array.from(
            { length: steps + 1 },
            (_, i) => interval * i
        );
    };

    const ticks = getChartTicks(best?.count!);

    const trend = useMemo(() => {
        if (data.length < 2) {
            return {
                direction: "neutral",
                percentage: 0,
                change: "0.0%"
            };
        }

        const current = data[data.length - 1];
        const previous = data[data.length - 2];

        const percentage = previous.count !== 0
            ? ((current.count - previous.count) / previous.count) * 100
            : current.count > 0 ? 100 : 0;
        
        const direction = current.count > previous.count
                ? "crece"
                : current.count < previous.count
                    ? "baja"
                    : "neutral";

        return {
            direction,
            percentage,
            change: `${percentage > 0 ? "+" : ""}${percentage.toFixed(1)}%`,
            description: `${previous.month} → ${current.month} ${direction}`
        };
    }, [data]);

    const safeTicks = useMemo(() => {
        if (!Array.isArray(ticks) || ticks.length === 0) return undefined;

        const uniqueSorted = Array.from(
            new Set(
                ticks.filter((v): v is number => typeof v === "number" && Number.isFinite(v))
            )
        ).sort((a, b) => a - b);

        // Si todos los ticks colapsaron a un solo valor (ej. [0]), deja que Recharts calcule o usa un rango mínimo
        return uniqueSorted.length > 1 ? uniqueSorted : undefined;
    }, [ticks]);

    return (
        <section className="w-full rounded-2xl border border-border bg-surface p-6 shadow-xs">
            {/* Encabezado + Toggle */}
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border-border bg-slate-50 text-ink-muted">
                        <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                        <h2 className="text-base font-semibold text-ink">
                            {title}
                        </h2>
                        <p className="text-xs text-ink-muted">{subtitle}</p>
                    </div>
                </div>
            </div>

            {/* KPIs superiores */}
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                    <p className="text-xs text-ink-muted">Ingresos del año</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
                        {prefix}{formatNumber(total)}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-ink-muted">Mejor més</p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-semibold tracking-tight text-ink">
                            {prefix}{formatNumber(best?.count!)}
                        </span>
                        <span className="text-xs text-ink-muted">{best?.month}</span>
                    </div>
                </div>

                <div>
                    <p className="text-xs text-ink-muted">{trend.description}</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-emerald-600">
                        {trend.change}
                    </p>
                </div>
            </div>

            {/* Gráfico principal */}
            <div className="mt-6 h-65 w-full">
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
                            domain={[0, best!.count]}
                            ticks={safeTicks}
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
                                    providerName={"Ingresos"}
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
                            dataKey="count"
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
        </section>
    );
}