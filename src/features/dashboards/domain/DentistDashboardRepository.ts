import type { CardModel } from "@/domain/card.type";
import type { MonthlyPoint } from "./MonthlyPoint";

export interface DentistDashboardRepository {
  stats(): Promise<CardModel[]>
  ortodonticsAnalytics(): Promise<MonthlyPoint[]>
  revenueAnalytics(): Promise<MonthlyPoint[]>
  /*getById(id: number): Promise<Staff | null>
  save(form: Staff): Promise<Staff>
  uploadAvatar(id: number, file: any): Promise<void>*/
}