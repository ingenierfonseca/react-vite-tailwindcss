export interface Staff {
    id: number;
    dniTypeId: number
    dni: string;
    firstName: string;
    lastName: string;
    phone?: string;
    email?: string;
    address?: string;
    avatar?: string;
    birthDate: string
    gender: string
    departmentId: number
    cityId: number
    latitude?: number | null
    longitude?: number | null
    jobPositionId: number
    hireDate: string
    isActive: boolean
}

export interface StaffInfo {
    id: number;
    dniTypeId: number
    dni: string;
    firstName: string;
    lastName: string;
    phone?: string;
    email?: string;
    address?: string;
    avatar?: string;
    birthDate: string
    gender: string
    departmentId: number
    cityId: number
    latitude?: number | null
    longitude?: number | null
    jobPositionId: number
    jobPositionName: string
    hireDate: string
    isActive: boolean
}