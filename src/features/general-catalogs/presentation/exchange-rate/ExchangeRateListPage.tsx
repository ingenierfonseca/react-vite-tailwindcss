import { EllipsisVertical } from "lucide-react";
import { Navigate } from "react-router";
import PageComponent from "@/shared/components/commons/PageComponent";
import PaginatedDataTable from "@/shared/components/pagination-data/PaginatedDataTable";
import { useExchangeRates } from "./hooks/useExchangeRates";
import ExchangeRateForm from "./components/ExchangeRateForm";
import { usePermissions } from "../../../../shared/hooks/usePermissions";
import { PermissionAction, PermissionResource } from "../../../../domain/permission.enum";
import type { Header } from "../../../invoice/components/InvoiceDetail";

const headers: Header[] = [
    { header: "De", className: "flex-2" },
    { header: "A", className: "flex-2" },
    { header: "Tasa", className: "flex-1" },
    { header: "Tasa Activa", className: "flex-2" },
];

const RESOURCE = PermissionResource.ExchangeRates;

export default function ExchangeRateListPage() {
    const { can } = usePermissions();
    const {
        isOpenCreateOrEdit, isOpenTransitionRight, openCreate,
        load, data, item, openPopUp, setItem, setOpenPopUp,
        setCurrentPage, pages, resetItem
    } = useExchangeRates();

    if (!can(PermissionAction.View, RESOURCE)) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <PageComponent
            title="Tipos de Cambio"
            description="Administra las tasas de cambio entre monedas"
            textButton="Agregar Tipo de Cambio"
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
                            className={`flex px-4 py-3 gap-2 items-center text-ink-muted ${index % 2 !== 0 ? "bg-surface-muted" : ""} hover:bg-surface-muted/50 transition-colors`}>
                            <span className="flex-2 ">{item.fromCurrency ? `${item.fromCurrency.symbol} - ${item.fromCurrency.name}` : `ID: ${item.fromCurrencyId}`}</span>
                            <span className="flex-2 ">{item.toCurrency ? `${item.toCurrency.symbol} - ${item.toCurrency.name}` : `ID: ${item.toCurrencyId}`}</span>
                            <span className="flex-1  font-mono">{item.rate}</span>
                            <span className="flex-2 ">{item.isActive ? "Activo": ""}</span>
                            <div className="flex-1 flex justify-end relative">
                                <button onClick={() => setOpenPopUp(item.id)}
                                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
                                    <EllipsisVertical size={20} />
                                </button>
                                {openPopUp === item.id && (
                                    <div className="absolute right-0 top-8 bg-surface border border-border rounded-md shadow-xl z-50 min-w-30"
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
                {isOpenCreateOrEdit && <ExchangeRateForm setIsOpen={openCreate} itemParam={item} reload={load} />}
            </div>
        </PageComponent>
    );
}
