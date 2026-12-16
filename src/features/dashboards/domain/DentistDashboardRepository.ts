import type { CardModel } from "@/domain/card.type";
import type { MonthlyPoint } from "./MonthlyPoint";
import type { Currency } from "@/features/general-catalogs/domain/entities/currency.type";

export interface DentistDashboardRepository {
  stats(): Promise<CardModel[]>
  ortodonticsAnalytics(): Promise<MonthlyPoint[]>
  revenueAnalytics(id: number): Promise<MonthlyPoint[]>
  currencies(): Promise<Currency[]>
  /*getById(id: number): Promise<Staff | null>
  save(form: Staff): Promise<Staff>
  uploadAvatar(id: number, file: any): Promise<void>*/
}