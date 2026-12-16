import { useQueries, useQuery } from "@tanstack/react-query"
import { type CardModel } from "@/domain/card.type"
import { dashboardContainer } from "../infrastruture/di/dashboardContainer"
import { type MonthlyPoint } from "../domain/MonthlyPoint"
import type { Currency } from "@/features/general-catalogs/domain/entities/currency.type"

const STALE_TIME = 1000 * 60 //* 5

export function useDentistDashboard() {
    const stats = useQuery<CardModel[]>({
        queryKey: ["dashboard", "dentist", "stats"],
        queryFn: () => dashboardContainer.dentistDashboardRepository.stats(),
        staleTime: STALE_TIME,
    })

    const ortodontics = useQuery<MonthlyPoint[]>({
        queryKey: ["dashboard", "dentist", "ortodontics"],
        queryFn: () => dashboardContainer.dentistDashboardRepository.ortodonticsAnalytics(),
        staleTime: STALE_TIME,
    })

    const currencies = useQuery<Currency[]>({
        queryKey: ["dashboard", "dentist", "currencies"],
        queryFn: () => dashboardContainer.dentistDashboardRepository.currencies(),
        staleTime: STALE_TIME,
    })

    const currencyList = currencies.data ?? []

    const revenueQueries = useQueries({
        queries: currencyList.map((currency) => ({
            queryKey: ["dashboard", "dentist", "revenues", currency.id],
            queryFn: () =>
                dashboardContainer.dentistDashboardRepository.revenueAnalytics(currency.id),
            staleTime: STALE_TIME,
            enabled: !!currency.id,
        })),
    })

    return {
        currencyList,
        stats,
        ortodontics,
        revenueQueries,
    }
}
