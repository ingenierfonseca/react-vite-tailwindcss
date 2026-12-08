export interface AssignmentSort {
    sortBy: string | null
    sortDirection: "asc" | "desc" | null
}

export interface StaffSupervisionAssignment {
    id: number
    supervisionId: number
    staffId: number
}

export interface StaffSupervisionAssignmentInfo {
    id: number
    staffId: number
    dni: string
    isActive: boolean
    avatar: string
    firstName: string
    lastName: string
    jobPosition: string
    roles: string[]
}