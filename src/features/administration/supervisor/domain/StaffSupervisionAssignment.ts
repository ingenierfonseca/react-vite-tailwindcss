export interface StaffSupervisionAssignment {
    id: number
    supervisionId: number
    staffId: number
}

export interface StaffSupervisionAssignmentInfo {
    id: number
    staffId: number
    isActive: boolean
    avatar: string
    firstName: string
    lastName: string
    jobPosition: string
}