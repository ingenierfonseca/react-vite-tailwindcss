import type { CardModel } from "@/domain/card.type";
import type { DentistDashboardRepository } from "../domain/DentistDashboardRepository";
import { DentistDashboardService } from "../services/DentistDashboardService";
import type { MonthlyPoint } from "../domain/MonthlyPoint";
import type { Currency } from "@/features/general-catalogs/domain/entities/currency.type";
import { CurrencyService } from "@/features/general-catalogs/infrastructure/services/currency.service";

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
    async revenueAnalytics(currencyId: number): Promise<MonthlyPoint[]> {
        try {
            return await DentistDashboardService.revenueAnalytics(currencyId)
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
    async currencies(): Promise<Currency[]> {
        try {
            return await CurrencyService.getActive()
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
}