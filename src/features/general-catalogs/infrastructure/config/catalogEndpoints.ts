const GEOGRAPHY_ENDPOINTS = {
  DEPARTMENTS: "/geography/departments/",
  CITIES: "/geography/cities/",
  CITIES_FOR_DEPARTMENT: (departmentId: number) => `/geography/departments/${departmentId}/cities`,
} as const;

export const CATALOG_ENDPOINTS = {
  APPOINTMENTSTATUS: "/appointment-status/",
  APPOINTMENTTYPE: "/appointmenttype/",
  CONSULTATIONTYPE: "/consultation-type/",
  CURRENCY: "/currency/",
  DOCTOR: "/doctor/",
  DNITYPE: "/dnitype/",
  EXCHANGERATE: "/exchangerate/",
  GEOGRAPHY: GEOGRAPHY_ENDPOINTS,
  JOBPOSITION: "/jobposition/",
  RESOURCE: "/resource/",
  RESOURCETYPE: "/resource-type/",
  SERVICE: "/service/",
  SPECIALTY: "/specialty/",
  USER: "/user/",
  ROLEPERMISSION: "/role-permission/",
  ROLE: "/role/",
  PERMISSION: "/permission/",
  STAFF: "/staff/",
  SUPERVISION: "/staffsupervision/",
  USERROLE: "/user-role/",
} as const;
