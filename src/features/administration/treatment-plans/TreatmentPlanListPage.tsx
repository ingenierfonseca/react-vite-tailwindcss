import { EllipsisVertical } from "lucide-react";
import { Navigate } from "react-router";
import PageComponent from "@/shared/components/commons/PageComponent";
import PaginatedDataTable from "@/shared/components/pagination-data/PaginatedDataTable";
import { useTreatmentPlans } from "./hooks/useTreatmentPlans";
import TreatmentPlanForm from "./components/TreatmentPlanForm";
import { usePermissions } from "../../../shared/hooks/usePermissions";
import { PermissionAction, PermissionResource } from "../../../domain/permission.enum";
import type { Header } from "../../invoice/components/InvoiceDetail";

const headers: Header[] = [
    { header: "Título", className: "flex-3" },
    { header: "Complejidad", className: "flex-1 hidden sm:block" },
    { header: "Precio", className: "flex-1" },
    { header: "Items", className: "flex-1 hidden md:block" },
];

const RESOURCE = PermissionResource.TreatmentPlans;

export default function TreatmentPlanListPage() {
    const { can } = usePermissions();
    const {
        isOpenCreateOrEdit, isOpenTransitionRight, openCreate,
        load, data, item, openPopUp, setItem, setOpenPopUp,
        setCurrentPage, pages, resetItem
    } = useTreatmentPlans();

    if (!can(PermissionAction.View, RESOURCE)) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <PageComponent
            title="Planes de Tratamiento"
            description="Administra los planes de tratamiento disponibles en la clínica"
            textButton="Agregar Plan"
            showButton={can(PermissionAction.Create, RESOURCE)}
            onclick={() => { resetItem(); openCreate(true); }}
        >
            <PaginatedDataTable
                columns={headers}
                pagination={data}
                onPageChange={setCurrentPage}
            >
                <div className="divide-y divide-border">
                    {data?.data?.map((item, index) => (
                        <div key={item.id}
                            className={`flex px-4 py-3 gap-2 items-center text-ink-muted ${index % 2 !== 0 ? "bg-surface" : "bg-surface-muted"} hover:bg-surface-muted/50 transition-colors`}>
                            <span className="flex-3  truncate">{item.title}</span>
                            <span className="flex-1 hidden sm:block">{item.complexity}</span>
                            <span className="flex-1  font-semibold">{item.currency?.symbol}{item.basePrice}</span>
                            <span className="flex-1 hidden md:block">{item.items.length} items</span>
                            <div className="flex-1 flex justify-end relative">
                                <button onClick={() => setOpenPopUp(item.id)}
                                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
                                    <EllipsisVertical size={20} />
                                </button>
                                {openPopUp === item.id && (
                                    <div className="absolute right-0 top-8 bg-surface-muted border-border rounded-md shadow-xl z-50 min-w-30"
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

            <div className={`fixed top-0 right-0 h-full w-full md:w-7/12 bg-surface shadow-2xl z-50 
                            transform transition-transform duration-500 ease-in-out 
                            ${isOpenTransitionRight ? "translate-x-0" : "translate-x-full"}`}>
                {isOpenCreateOrEdit && <TreatmentPlanForm setIsOpen={openCreate} itemParam={item} reload={load} />}
            </div>
        </PageComponent>
    );
}
