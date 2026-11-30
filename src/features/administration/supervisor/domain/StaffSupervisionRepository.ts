import type { PaginatedResponse } from "@/domain/paginatedResponse"
import type { GetParams } from "@/shared/base-service/baseCatalogService"
import type { StaffSupervision, StaffSupervisionInfo } from "./StaffSupervision"
import type { StaffSupervisionAssignment, StaffSupervisionAssignmentInfo } from "./StaffSupervisionAssignment"

export interface StaffSupervisionRepository {
  list({ page, search, size }: GetParams): Promise<PaginatedResponse<StaffSupervisionInfo>>
  find(id: number): Promise<StaffSupervisionInfo | null>
  save(form: StaffSupervision): Promise<StaffSupervisionInfo>
  //update(id: number, form: StaffSupervision): Promise<StaffSupervision>
  listAssignment(id: number, { page, search, size }: GetParams): Promise<PaginatedResponse<StaffSupervisionAssignmentInfo>>
  assignment(form: StaffSupervisionAssignment): Promise<StaffSupervisionAssignmentInfo>
  deleteAssignment(id: number): Promise<boolean>
}