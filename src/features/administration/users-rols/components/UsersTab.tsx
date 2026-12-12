import { useUsers } from "../hooks/useUsers";
import { useAdminUserColumns } from "../hooks/useAdminUserColumns";
import { PaginatedTable } from "@/shared/components/pagination-data/PaginatedDataTable";
import type { AdminUser } from "@/domain/adminUser.type";

interface UsersTabProps {
    openEdit: (user: AdminUser) => void
}
export default function UsersTab({openEdit}: UsersTabProps) {
    const {
            data, setSize,
            currentPage, setCurrentPage, handleAssignmentSearch, search,
        } = useUsers();

    const columns = useAdminUserColumns({
        onEdit: (user) => {
            openEdit(user);
        },
    });

    return (
        <div>
            <div className="pl-3 ml-1 mb-4 mt-2">
                <p className="pl-2 border-l-4 border-accent text-md text-ink font-bold">
                    Todos los usuarios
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
                searchLabel="Buscar usuario"
                search={search}
                onSearchChange={handleAssignmentSearch}
                btnVisible={false} />}
        </div>
    )
}