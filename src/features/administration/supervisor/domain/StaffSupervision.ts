export const SupervisionScopeType = {
  Global: 1,
  Branch: 2,
  BranchSelectedStaff: 3,
} as const;

export type SupervisionScopeType =
  (typeof SupervisionScopeType)[keyof typeof SupervisionScopeType];

export interface StaffSupervision {
    id: number
    staffId: number
    scopeType: SupervisionScopeType
    isActive: boolean
  }

export interface StaffSupervisionInfo {
    id: number
    staffId: number
    scopeType: SupervisionScopeType
    scopeName: string
    isActive: boolean
    avatar: string
    firstName: string
    lastName: string
}

export const SupervisionScopeLabel: Record<SupervisionScopeType, string> = {
  [SupervisionScopeType.Global]: "Global",
  [SupervisionScopeType.Branch]: "Branch",
  [SupervisionScopeType.BranchSelectedStaff]: "BranchSelectedStaff",
};