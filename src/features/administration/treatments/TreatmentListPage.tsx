import { EllipsisVertical } from "lucide-react";
import { Navigate } from "react-router";
import PageComponent from "@/shared/components/commons/PageComponent";
import TreatmentForm from "./components/TreatmentForm";
import { useTreatments } from "./hooks/useTreatmetns";
import { usePermissions } from "../../../shared/hooks/usePermissions";
import { PermissionAction, PermissionResource } from "../../../domain/permission.enum";
import PaginatedDataTable from "@/shared/components/pagination-data/PaginatedDataTable";
import type { Header } from "@/domain/header.type";

const headers: Header[] = [
    { header: "Tratamiento", className: "flex-3" },
    { header: "Descripcion", className: "flex-1 hidden sm:block" },
    { header: "Precio", className: "flex-1" },
    { header: "Estado", className: "flex-1 hidden md:block" },
];

const RESOURCE = PermissionResource.Treatments;

export default function TreatmentListPage() {
    const { can } = usePermissions();
    const {
        isOpenCreateOrEdit,
        isOpenTransitionRight,
        openCreate,
        load, data, item, openPopUp, setItem, setOpenPopUp,
        setCurrentPage
    } = useTreatments()

    if (!can(PermissionAction.View, RESOURCE)) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <PageComponent
            title="Tratamientos"
            description="Administra los tratamientos que se realizan en esta clinica"
            textButton="Agregar Tratamiento"
            showButton={can(PermissionAction.Create, RESOURCE)}
            onclick={() => openCreate(true)}>

            <PaginatedDataTable
                columns={headers}
                pagination={data}
                onPageChange={setCurrentPage}
            >
                <div className="divide-y divide-border">
                    {data?.data?.map((item, index) => (
                        <div key={item?.name}
                            className={`flex px-4 py-3 gap-2 items-center text-ink-muted ${index % 2 !== 0 ? "bg-surface" : "bg-surface-muted"} hover:bg-bg-surface-muted/50 transition-colors`}>
                            <span className="flex-3  truncate">{item?.name}</span>
                            <span className="flex-1 hidden sm:block">{item?.description}</span>
                            <span className="flex-1  font-semibold">{item?.currency?.symbol}{item?.price}</span>
                            <span className="flex-1 hidden md:block">{item?.isActive ? 'Activo' : 'Inactivo'}</span>
                            <div className="flex-1 flex justify-end relative">
                                <button onClick={() => setOpenPopUp(item!.id)}
                                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
                                    <EllipsisVertical size={20} />
                                </button>
                                {openPopUp === item!.id && (
                                    <div className="absolute right-0 top-8 bg-surface border-border rounded-md shadow-xl z-50 min-w-30"
                                        onMouseLeave={() => setOpenPopUp(0)}>
                                        {can(PermissionAction.Update, RESOURCE) && (
                                            <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm "
                                                onClick={() => { setItem(item); openCreate(true); }}>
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

            <div
                className={`fixed top-0 right-0 h-full w-full md:w-7/12 bg-surface shadow-2xl z-50 
                    transform transition-transform duration-500 ease-in-out 
                    ${isOpenTransitionRight ? 'translate-x-0' : 'translate-x-full'
                    }`}>
                {isOpenCreateOrEdit && <TreatmentForm setIsOpen={openCreate} treatmentParam={item} reload={load} />}
            </div>
        </PageComponent>
    )
}
