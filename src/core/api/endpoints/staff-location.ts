export const STAFF_LOCATION_ENDPOINTS = {
  BRANCHES: "/branches",
  BRANCH_CREATE: "/branches",
  BRANCH: (id: number) => `/branches/${id}`,
  BRANCH_STAFF_ASSIGNMENTS: "/branches/staff-assignments",
  BRANCH_ASSIGN_STAFF: (branchId: number, staffId: number) => `/branches/${branchId}/staff/${staffId}`,
  BRANCH_SUPERVISOR_ASSIGNMENTS: (branchId: number) => `/branches/${branchId}/supervisor-assignments`,
  BRANCH_SUPERVISOR_USERS: (branchId: number, supervisorUserId: number) => `/branches/${branchId}/supervisors/${supervisorUserId}/users`,
  STAFF_LOCATIONS_LATEST: "/staff-locations/latest",
  STAFF_LOCATION_REPORT_MINE: "/staff-locations/me",
} as const;
