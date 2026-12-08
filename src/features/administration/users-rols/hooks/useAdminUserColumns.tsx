import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { PermissionAction, PermissionResource } from "@/domain/permission.enum";
import type { AdminUser } from "@/domain/adminUser.type";
import type { ColumnDef } from "@/shared/components/pagination-data/PaginatedDataTable";
import { AvatarInfoMd } from "@/shared/components/commons/AvatarInfo";
import BadgeApp from "@/shared/components/commons/BadgeApp";
import { usePermissions } from "@/shared/hooks/usePermissions";
import type { RowAction } from "@/domain/RowAction";
import { EditIconButtonApp } from "@/shared/components/commons/ButtonSaveApp";

interface UseAdminUserColumnsParams {
    onEdit: (user: AdminUser) => void;
    onDelete?: (user: AdminUser) => void;
}

const RESOURCE = PermissionResource.Users;
export function useAdminUserColumns({ onEdit, onDelete }: UseAdminUserColumnsParams) {
    const [openRowKey] = useState<string | number | null>(null);
    const { can } = usePermissions();

    return useMemo<ColumnDef<AdminUser>[]>(() => {
        /*const actions: RowAction<AdminUser>[] = [
            {
                id: "edit",
                label: "Editar Usuario",
                icon: <Edit2 size={18} />,
                hidden: () => !can(PermissionAction.Update, RESOURCE),
                onClick: onEdit,
            },
        ];

        /*if (onDelete) {
            actions.push({
                id: "delete",
                label: "Eliminar Usuario",
                icon: <Trash2 size={18} />,
                variant: "danger",
                hidden: () => !can(PermissionAction.Delete, RESOURCE),
                onClick: onDelete,
            });
        }*/

        const action: RowAction<AdminUser> =
        {
            id: "delete",
            label: "Eliminar Staff",
            icon: <Trash2 size={18} />,
            variant: "danger",
            hidden: () => !can(PermissionAction.Update, RESOURCE),
            onClick: onEdit!,
        };

        return [
            {
                id: "user",
                header: "Usuario",
                sortable: true,
                cell: (item) => (
                    <AvatarInfoMd
                        avatar={null}
                        firstName={item.username}
                        lastName={item.username}
                        title={item.email}
                        onClick={() => { }}
                    />
                ),
            },
            {
                id: "roles",
                header: "Roles",
                sortable: true,
                cell: () => <BadgeApp label="Administrador" variant="neutral" />,
            },
            {
                id: "position",
                header: "Puesto",
                sortable: true,
                cell: () => <span>IT</span>,
            },
            {
                id: "status",
                header: "Estado",
                sortable: true,
                cell: (item) => (
                    <BadgeApp
                        label={item.isActive ? "Activo" : "Inactivo"}
                        variant={item.isActive ? "success" : "danger"}
                    />
                ),
            },
            {
                id: "lastactive",
                header: "Ultima vez activo",
                className: "min-w-40",
                cell: () => <span>Hoy, 08:50</span>,
            },
            {
                id: "actions",
                header: "Acciones",
                align: "right",
                cell: (item) => (
                    <>
                        {can(PermissionAction.Delete, RESOURCE) && (
                            <EditIconButtonApp onClick={() => action.onClick(item)} />
                        )}
                    </>
                ),
            },
        ];
    }, [can, onEdit, onDelete, openRowKey]);
}

{/*<RowActionsMenu
                        item={item}
                        rowKey={item.id}
                        actions={actions}
                        openKey={openRowKey}
                        onOpenKeyChange={setOpenRowKey}
                    />*/}