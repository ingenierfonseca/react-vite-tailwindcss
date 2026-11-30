export interface AppRole {
  id: number;
  name: string;
  description: string
}

export interface AppRoleInfo {
  id: number;
  name: string;
  description: string
  countUsers: number
  assignedPermissions: number
  totalPermissions: number
}
