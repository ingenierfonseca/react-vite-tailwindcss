import AppointmentList from "../../features/appointments/AppointmentList";
import Invoice from "../../features/invoice/pages/InvoiceListPage";
import Odontogram from "../../features/odontogram/Odontogram";
import DashboardPage from "../../pages/DashboardPage";
import PatientListPage from "../../features/patients/page/PatientListPage";
import CompanySettingsPage from "../../features/company-settings/presentation/CompanySettingsPage";
import CreditProductsPage from "@/features/credit/presentation/CreditProductsPage";
import CreditApplicationsPage from "@/features/credit/presentation/CreditApplicationsPage";
import CreditPortfolioPage from "@/features/credit/presentation/CreditPortfolioPage";
import CreditCollectionsPage from "@/features/credit/presentation/CreditCollectionsPage";
import StaffLocationMonitorPage from "@/features/staff-location/presentation/StaffLocationMonitorPage";
import BranchesPage from "@/features/staff-location/presentation/BranchesPage";
import AppointmentTypeListPage from "../../features/general-catalogs/presentation/apointment-type/AppointmentTypeListPage";
import PatientBulkUploadPage from "../../features/upload-data/patient/PatientBulkUploadPage";
import ClinicalHistoryBulkUploadPage from "../../features/upload-data/clinical-history/ClinicalHistoryBulkUploadPage";
import CustomerClinicalHistoryDashboard from "@/features/clinical-history/CustomerClinicalHistoryPage";
import ConsultationHistoryDetailPage from "@/features/clinical-history/ConsultationHistoryDetailPage";
import TreatmentListPage from "@/features/administration/treatments/TreatmentListPage";
import DoctorListPage from "@/features/administration/doctors/DoctorListPage";
import TreatmentPlanListPage from "@/features/administration/treatment-plans/TreatmentPlanListPage";
import CurrencyListPage from "@/features/general-catalogs/presentation/currencies/CurrencyListPage";
import TreatmentCategoryListPage from "@/features/general-catalogs/presentation/treatment-category/TreatmentCategoryListPage";
import ExchangeRateListPage from "@/features/general-catalogs/presentation/exchange-rate/ExchangeRateListPage";
import RolesListPage from "@/features/administration/roles/RolesListPage";
import PermissionListPage from "@/features/administration/permissions/PermissionListPage";
import ResourceTypeListPage from "@/features/general-catalogs/presentation/resource-type/ResourceTypeListPage";
import ResourceListPage from "@/features/general-catalogs/presentation/resource/ResourceListPage";
import AppointmentStatusListPage from "@/features/general-catalogs/presentation/appointment-status/AppointmentStatusListPage";
import SpecialtyListPage from "@/features/general-catalogs/presentation/specialty/SpecialtyListPage";
import ServiceListPage from "@/features/administration/service/ServicesListPage";
import ConsultationTypeListPage from "@/features/general-catalogs/presentation/consultation-type/ConsultationTypeListPage";
import StaffListPage from "@/features/administration/staff/StaffListPage";
import UsersRolesPage from "@/features/administration/users-rols/UsersRolsPage";
import { CustomerClientsPage } from "@/app/composition/CustomerClientsPage";
import SupervisorPage from "@/features/administration/supervisor/SupervisorPage";
import DentistAdminDashboard from "@/features/dashboards/presentation/DentistAdminDashboard";

export const routesConfig = [
  {
    path: "/dashboard",
    title: "Dashboard",
    description: "Resumen financiero · Noviembre 2026",
    element: <DashboardPage />,
  },
  {
    path: "/dashboard-clinic",
    title: "Dashboard",
    description: "",
    element: <DentistAdminDashboard />,
  },
  {
    path: "/appointments",
    title: "Administración de Citas",
    description: "Administración de citas",
    element: <AppointmentList />,
  },
  {
    path: "/clients",
    title: "Clientes",
    element: <CustomerClientsPage />
  },
  {
    path: "/patients",
    title: "Pacientes",
    element: <PatientListPage />
  },
  {
    path: "/odontogram",
    title: "Odontograma",
    element: <Odontogram />
  },
  {
    path: "/invoice",
    title: "Factura",
    element: <Invoice />
  },
  {
    path: "/doctors",
    title: "Doctores",
    element: <DoctorListPage />
  },
  {
    path: "/treatment-plans",
    title: "Planes de Tratamiento",
    element: <TreatmentPlanListPage />
  },
  {
    path: "/currencies",
    title: "Monedas",
    element: <CurrencyListPage />
  },
  {
    path: "/settings",
    title: "Personalizar",
    element: <CompanySettingsPage />
  },
  {
    path: "/credit/products",
    title: "Productos de crédito",
    element: <CreditProductsPage />,
  },
  {
    path: "/credit/applications",
    title: "Solicitudes de crédito",
    element: <CreditApplicationsPage />,
  },
  {
    path: "/credit/portfolio",
    title: "Cartera de préstamos",
    element: <CreditPortfolioPage />,
  },
  {
    path: "/credit/collections",
    title: "Cobranza",
    element: <CreditCollectionsPage />,
  },
  {
    path: "/live-tracking",
    title: "Ubicación del personal",
    element: <StaffLocationMonitorPage />,
  },
  {
    path: "/branches",
    title: "Sucursales",
    element: <BranchesPage />,
  },
  {
    path: "/settings/personalize",
    title: "Personalizar",
    element: <CompanySettingsPage />
  },
  {
    path: "/treatments",
    title: "Tratamientos",
    element: <TreatmentListPage />
  },
  {
    path: "/appointment-types",
    title: "Tipo de Citas",
    element: <AppointmentTypeListPage />
  },
  {
    path: "/treatment-categories",
    title: "Categorías de Tratamiento",
    element: <TreatmentCategoryListPage />
  },
  {
    path: "/exchange-rates",
    title: "Tipos de Cambio",
    element: <ExchangeRateListPage />
  },
  {
    path: "/users-rols",
    title: "Roles de Usuario",
    element: <UsersRolesPage />
  },
  {
    path: "/supervisor",
    title: "Supervisor",
    element: <SupervisorPage />
  },
  {
    path: "/roles",
    title: "Roles",
    element: <RolesListPage />
  },
  {
    path: "/permissions",
    title: "Permisos",
    element: <PermissionListPage />
  },
  {
    path: "/resource-types",
    title: "Tipos de Recurso",
    element: <ResourceTypeListPage />
  },
  {
    path: "/resources",
    title: "Recursos",
    element: <ResourceListPage />
  },
  {
    path: "/appointment-statuses",
    title: "Estados de Cita",
    element: <AppointmentStatusListPage />
  },
  {
    path: "/consultation-types",
    title: "Tipos de Consulta",
    element: <ConsultationTypeListPage />
  },
  {
    path: "/services",
    title: "Servicios",
    element: <ServiceListPage />
  },
  {
    path: "/specialties",
    title: "Especialidades",
    element: <SpecialtyListPage />
  },
  {
    path: "/staff",
    title: "Staff",
    element: <StaffListPage />
  },
  {
    path: "/imports/patients",
    title: "Importacion de Pacientes",
    element: <PatientBulkUploadPage />
  },
  {
    path: "/patients/:id/consultation-history/:consultationId",//"/patients/:id/treatment-plan/:treatmentId",
    title: "Historial clinico",
    element: <CustomerClinicalHistoryDashboard />
  },
  /*{
    path: "/patients/:id/consultation-history/:consultationId",
    title: "Detalle de consulta",
    element: <ConsultationHistoryDetailPage />
  },*/
  {
    path: "/imports/clinical-history",
    title: "Importar Historial Clínico",
    element: <ClinicalHistoryBulkUploadPage />
  }
];
