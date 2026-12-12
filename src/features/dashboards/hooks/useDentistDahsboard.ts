import { useQuery } from "@tanstack/react-query"
import { type CardModel } from "@/domain/card.type"
import { dashboardContainer } from "../infrastruture/di/dashboardContainer"
import { type MonthlyPoint } from "../domain/MonthlyPoint"

const STALE_TIME = 1000 * 60 * 5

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

    const revenues = useQuery<MonthlyPoint[]>({
        queryKey: ["dashboard", "dentist", "revenues"],
        queryFn: () => dashboardContainer.dentistDashboardRepository.revenueAnalytics(),
        staleTime: STALE_TIME,
    })

    return {
        stats,
        ortodontics,
        revenues,
    }
}
