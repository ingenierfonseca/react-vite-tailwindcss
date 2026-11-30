import type { PaginatedResponse } from "@/domain/paginatedResponse"
import type { Staff } from "@/domain/staff.type"
import type { GetParams } from "@/shared/base-service/baseCatalogService"

export interface StaffRepository {
  list({ page, search, size }: GetParams): Promise<PaginatedResponse<Staff>>
  getById(id: number): Promise<Staff | null>
  save(form: Staff): Promise<Staff>
  uploadAvatar(id: number, file: any): Promise<void>
}