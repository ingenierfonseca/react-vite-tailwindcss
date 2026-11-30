import SearchApp from "@/shared/components/commons/SearchApp";
import { useUsers } from "../hooks/useUsers";
import { useAdminUserColumns } from "../hooks/useAdminUserColumns";
import { PaginatedTable } from "@/shared/components/pagination-data/PaginatedDataTable";
import type { AdminUser } from "@/domain/adminUser.type";

interface UsersTabProps {
    openEdit: (user: AdminUser) => void
}
export default function UsersTab({openEdit}: UsersTabProps) {
    const {
            openCreate,
            load, data, item, openPopUp, setItem, setOpenPopUp,
            currentPage, setCurrentPage, pages,
        } = useUsers();

    const columns = useAdminUserColumns({
        onEdit: (user) => {
            setItem(user);
            openCreate(true);
        },
    });

    return (
        <div>
            <div className="pl-3 ml-1 mb-4 mt-2">
                <p className="pl-2 border-l-4 border-primary text-md text-black font-bold">
                    Todos los usuarios
                </p>
                <p className="text-sm mb-4">Mostrando {data?.pageSize} de {data?.totalItems} usuarios</p>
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
                onPageChange={setCurrentPage} />}
        </div>
    )
}