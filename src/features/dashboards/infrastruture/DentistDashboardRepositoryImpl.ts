import type { CardModel } from "@/domain/card.type";
import type { DentistDashboardRepository } from "../domain/DentistDashboardRepository";
import { DentistDashboardService } from "../services/DentistDashboardService";
import type { MonthlyPoint } from "../domain/MonthlyPoint";

export class DentistDashboardRepositoryImpl implements DentistDashboardRepository {
    async stats(): Promise<CardModel[]> {
        try {
            return await DentistDashboardService.stats()
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
    async ortodonticsAnalytics(): Promise<MonthlyPoint[]> {
        try {
            return await DentistDashboardService.ortodonticsAnalytics()
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
    async revenueAnalytics(): Promise<MonthlyPoint[]> {
        try {
            return await DentistDashboardService.revenueAnalytics()
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
}