import { PaginatedTable } from "@/shared/components/pagination-data/PaginatedDataTable";
import { useOutstandingColumns } from "../../hooks/useOutstandingColumn";
import { useCustomersPendingInvoice } from "../../hooks/useCustomersPendingInvoice";

export default function OutstandingBalance() {
    const {
            data, setSize,
            currentPage, setCurrentPage, handleAssignmentSearch, search,
        } = useCustomersPendingInvoice();

    const columns = useOutstandingColumns();

    return (
        <div className="bg-surface rounded-lg p-3 border border-border">
            <div className="pl-3 ml-1 mb-4 mt-2">
                <p className="pl-2 border-l-4 border-accent text-md text-ink font-bold">
                    Principales saldos pendientes
                </p>
                <p className="text-sm text-ink-muted mb-4">Mostrando {data?.totalItems! > (data?.pageSize! *currentPage) ! ? 1   : data?.totalItems!} de {data?.totalItems} usuarios</p>
            </div>

            {data && <PaginatedTable
                data={data?.data!}
                columns={columns}
                getRowId={(item) => item.id}
                isLoading={false}
                sortBy={"status"}
                sortDirection={"desc"}
                pagination={{
                    page: currentPage,
                    pageSize: data?.pageSize ?? 10,
                    totalItems: data?.totalItems ?? 0,
                    totalPages: data?.totalPages,
                }}
                onPageChange={setCurrentPage}
                onPageSizeChange={setSize}
                searchLabel="Buscar paciente"
                search={search}
                onSearchChange={handleAssignmentSearch}
                btnVisible={false} />}
        </div>
    )
}