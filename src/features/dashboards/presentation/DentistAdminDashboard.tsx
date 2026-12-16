import type { UseQueryResult } from "@tanstack/react-query";
import { PageComponentBasic } from "@/shared/components/commons/PageComponent";
import { useDentistDashboard } from "../hooks/useDentistDahsboard";
import DashboardCard from "@/shared/components/dashboard/DashboardCard";
import { BarAnalyticsCard } from "./components/BarAnalyticsCard";
import { TrendAnalyticsCard } from "./components/TrendAnalytics";
import { SectionEmpty, SectionError } from "./components/DashboardSectionState";
import { ChartCardSkeleton, StatCardSkeleton } from "./skeletons";
import type { MonthlyPoint } from "../domain/MonthlyPoint";
import OutstandingBalance from "./components/OutstandingBalance";

const STAT_SKELETON_COUNT = 4;

const isLoading = (query: Pick<UseQueryResult, "isPending" | "isError" | "isFetching">) =>
    query.isPending || (query.isError && query.isFetching);

interface ChartSectionProps {
    query: UseQueryResult<MonthlyPoint[]>;
    errorMessage: string;
    emptyMessage: string;
    render: (data: MonthlyPoint[]) => React.ReactNode;
}

function ChartSection({ query, errorMessage, emptyMessage, render }: ChartSectionProps) {
    if (isLoading(query)) {
        return (
            <div aria-busy="true">
                <span role="status" className="sr-only">Cargando gráfica</span>
                <ChartCardSkeleton />
            </div>
        );
    }

    if (query.isError) {
        return <SectionError message={errorMessage} onRetry={() => query.refetch()} />;
    }

    if (!query.data || query.data.length === 0) {
        return <SectionEmpty message={emptyMessage} />;
    }

    return <>{render(query.data)}</>;
}

export default function DentistAdminDashboard() {
    const { currencyList, stats, ortodontics, revenueQueries } = useDentistDashboard()

    return (
        <PageComponentBasic
            title=""
            description=""
            background="bg-canva"
        >
            <div className="flex flex-col gap-3">
                <section
                    aria-busy={isLoading(stats)}
                    aria-label="Indicadores"
                    className={`transition-all duration-700 delay-100 ease-out`}
                >
                    {isLoading(stats) && (
                        <>
                            <span role="status" className="sr-only">Cargando indicadores</span>
                            <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(350px,1fr))]">
                                {Array.from({ length: STAT_SKELETON_COUNT }, (_, index) => (
                                    <StatCardSkeleton key={index} />
                                ))}
                            </div>
                        </>
                    )}

                    {stats.isError && !stats.isFetching && (
                        <SectionError message="No se pudieron cargar los indicadores." onRetry={() => stats.refetch()} />
                    )}

                    {stats.isSuccess && (
                        stats.data.length === 0 ? (
                            <SectionEmpty message="No hay indicadores disponibles." />
                        ) : (
                            <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(290px,1fr))]">
                                {stats.data.map((stat, index) => (
                                    <DashboardCard key={index} stat={stat} />
                                ))}
                            </div>
                        )
                    )}
                </section>

                <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(630px,1fr))]">
                    <ChartSection
                        query={ortodontics}
                        errorMessage="No se pudieron cargar los planes de ortodoncia."
                        emptyMessage="No hay planes de ortodoncia registrados."
                        render={(data) => <BarAnalyticsCard title="Planes de ortodoncia" data={data} />}
                    />
                    {currencyList.map((currency, index) => {
                        const currencyRevenueQuery = revenueQueries[index]
                        return (
                            <ChartSection
                                key={currency.id}
                                query={currencyRevenueQuery}
                                errorMessage="No se pudo cargar el análisis de ingresos."
                                emptyMessage="No hay ingresos registrados en los últimos meses."
                                render={(data) => (
                                    <TrendAnalyticsCard
                                        title={`Análisis de ingresos ${currency.name} (${currency.symbol})`}
                                        subtitle="Ultimos 12 meses"
                                        data={data}
                                        prefix={currency.symbol} />
                                )}
                            />
                        )
                    })}
                </div>

                <OutstandingBalance />
            </div>
        </PageComponentBasic>
    )
}
