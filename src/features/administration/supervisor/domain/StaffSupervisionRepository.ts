import type { PaginatedResponse } from "@/domain/paginatedResponse"
import type { GetParams } from "@/shared/base-service/baseCatalogService"
import type { StaffSupervision, StaffSupervisionInfo } from "./StaffSupervision"
import type { AssignmentSort, StaffSupervisionAssignment, StaffSupervisionAssignmentInfo } from "./StaffSupervisionAssignment"
import type { AvailableStaff } from "./AvailableStaff"

export interface StaffSupervisionRepository {
  list({ page, search, size }: GetParams): Promise<PaginatedResponse<StaffSupervisionInfo>>
  find(id: number): Promise<StaffSupervisionInfo | null>
  save(form: StaffSupervision): Promise<StaffSupervisionInfo>
  //update(id: number, form: StaffSupervision): Promise<StaffSupervision>
  listAvailableSupervisors({ page, search, size }: GetParams): Promise<PaginatedResponse<AvailableStaff>>
  listAvailableStaff(supervisionId: number, { page, search, size }: GetParams): Promise<PaginatedResponse<AvailableStaff>>
  listAssignment(id: number, { page, search, size }: GetParams, sort?: AssignmentSort): Promise<PaginatedResponse<StaffSupervisionAssignmentInfo>>
  assignment(form: StaffSupervisionAssignment): Promise<StaffSupervisionAssignmentInfo>
  deleteAssignment(id: number): Promise<boolean>
}
