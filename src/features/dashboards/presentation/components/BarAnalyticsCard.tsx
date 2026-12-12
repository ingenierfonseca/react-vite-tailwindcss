import {
    ResponsiveContainer,
    ComposedChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Line,
} from "recharts";
import type { MonthlyPoint } from "../../domain/MonthlyPoint";
import { useMemo } from "react";

interface BarAnalyticsCardProps {
    title: string;
    data: MonthlyPoint[];
    onViewReports?: () => void;
}

export function BarAnalyticsCard({
    title,
    data,
    //onViewReports,
}: BarAnalyticsCardProps) {//bg-[#ff7343]
    const best = data.reduce<MonthlyPoint | null>(
            (max, current) =>
                !max || current.count > max.count ? current : max,
            null
        );
        const total = data.reduce((sum, x) => sum + x.count, 0);
    
        const getChartTicks = (maxValue: number, steps = best?.count! < 4 ? best?.count! : 4) => {
            const interval = Math.ceil(maxValue / steps / 100) * best?.count! <= 10 ? 1 : 100;
    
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

    return (
        <section className="w-full rounded-xl border border-border bg-surface p-6 shadow-xs">
            {/* Cabecera */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-ink">{title}</h2>

                {/*<button
                    type="button"
                    onClick={onViewReports}
                    className="inline-flex items-center gap-1.5 border-b border-slate-700 pb-0.5 text-sm font-medium text-slate-800 transition-opacity hover:opacity-75"
                >
                    <span>View Reports</span>
                    <ArrowRight className="h-4 w-4" />
                </button>*/}
            </div>

            {/* KPIs superiores */}
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                    <p className="text-xs text-ink-muted">Ortodoncias en el año</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
                        {total}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-ink-muted">Mejor més</p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-semibold tracking-tight text-ink">
                            {best?.count}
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

            {/* Gráfico */}
            <div className="mt-6 h-65 w-full">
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
                            domain={[0, best?.count!]}
                            ticks={ticks}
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
                            dataKey="count"
                            name="Cantidad"
                            stackId="sales"
                            fill="var(--color-accent)"
                            barSize={24}
                        />

                        <Line
                            type="monotone"
                            dataKey="count"
                            name="Cantidad proyectada"
                            stroke="var(--color-primary)"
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
                                stroke: "var(--color-accent)",
                                strokeWidth: 2.5,
                            }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}