import { EllipsisVertical } from "lucide-react";
import { Navigate } from "react-router";
import PageComponent from "@/shared/components/commons/PageComponent";
import PaginatedDataTable from "@/shared/components/pagination-data/PaginatedDataTable";
import { useDoctors } from "./hooks/useDoctors";
import DoctorForm from "./components/DoctorForm";
import { usePermissions } from "../../../shared/hooks/usePermissions";
import { PermissionAction, PermissionResource } from "../../../domain/permission.enum";
import type { Header } from "../../invoice/components/InvoiceDetail";
import { calculateAgeFromString } from "@/shared/utils/date.util";

const headers: Header[] = [
    { header: "Doctor(a)", className: "flex-2" },
    { header: "Edad", className: "flex-1" },
    { header: "Area", className: "flex-1 hidden md:block" },
    { header: "Especialidad", className: "flex-1 hidden sm:block" },
];

const RESOURCE = PermissionResource.Doctors;

export default function DoctorListPage() {
    const { can } = usePermissions();
    const {
        isOpenCreateOrEdit, isOpenTransitionRight, openCreate,
        load, data, openPopUp, setOpenPopUp,
        setCurrentPage, pages, id, setId
    } = useDoctors();

    if (!can(PermissionAction.View, RESOURCE)) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <PageComponent
            title="Doctores"
            description="Administra los doctores registrados en la clínica"
            textButton="Agregar Doctor"
            showButton={can(PermissionAction.Create, RESOURCE)}
            onclick={() => { setId(0); openCreate(true); }}
        >
            <PaginatedDataTable
                columns={headers}
                pagination={data}
                onPageChange={setCurrentPage}
            >
                <div className="divide-y divide-border">
                    {data?.data?.map((item, index) => (
                        <div key={item.id}
                            className={`flex px-4 py-3 gap-2 items-center text-ink-muted ${index % 2 !== 0 ? "bg-surface" : "bg-surface-muted"} hover:bg-surface-muted/50  transition-colors`}>
                            <span className="flex-2 ">{`${item.firstName} ${item.lastName}`}</span>
                            <span className="flex-1 ">{calculateAgeFromString(item.birthDate)}</span>
                            <span className="flex-1 hidden md:block">{item.service}</span>
                            <span className="flex-1 hidden sm:block">{item.specialty}</span>
                            <div className="flex-1 flex justify-end relative">
                                <button onClick={() => setOpenPopUp(item.id)}
                                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
                                    <EllipsisVertical size={20} />
                                </button>
                                {openPopUp === item.id && (
                                    <div className="absolute right-0 top-8 bg-surface-muted border border-border rounded-md shadow-xl z-50 min-w-30"
                                        onMouseLeave={() => setOpenPopUp(0)}>
                                        {can(PermissionAction.Update, RESOURCE) && (
                                            <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm "
                                                onClick={() => { setId(item.id); openCreate(true); }}>
                                                Editar
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </PaginatedDataTable>

            <div className={`fixed top-0 right-0 h-full w-full md:w-7/12 bg-surface shadow-2xl z-50 
                            transform transition-transform duration-500 ease-in-out 
                            ${isOpenTransitionRight ? "translate-x-0" : "translate-x-full"}`}>
                {isOpenCreateOrEdit && <DoctorForm setIsOpen={openCreate} id={id} reload={load} />}
            </div>
        </PageComponent>
    );
}
