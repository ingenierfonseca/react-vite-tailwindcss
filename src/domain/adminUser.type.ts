export interface AdminUser {
  id: number;
  username: string;
  email: string;
  password?: string;
  roles: string[];
  permissions: string[];
  staffId: number,
  isActive: boolean;
  isUnlook: boolean
  webPlatformAccess: boolean
  mobilePlatformAccess: boolean
}

export interface UserRoleDashboard {
  title: string
  value: string
  description: string
  additionalInfo: string
}
