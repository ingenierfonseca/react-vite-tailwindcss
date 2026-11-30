export interface Department {
  id: number;
  code: string;
  name: string;
  isAutonomousRegion: boolean;
}

export interface City {
  id: number;
  departmentId: number;
  code: string;
  name: string;
  isDepartmentCapital: boolean;
  isPrincipalCity: boolean;
}