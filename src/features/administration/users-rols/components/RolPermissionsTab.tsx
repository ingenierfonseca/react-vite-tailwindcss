import PaginatedFoot from "@/shared/components/pagination-data/PaginatedFoot";
import { CircularProgress, Typography } from "@mui/material";
import { KeyRound, Lock, Users } from "lucide-react";
import PermissionGridSkeleton from "./PermissionGridSkeleton";
import PermissionGrid from "./PermissionGrid";
import { useEffect } from "react";
import { useRolePermissions } from "../hooks/useRolePermissions";

export default function RolPermissionsTab() {
    const {
        loading, error, roleGroups, savingRoleId, handlePermissionsChange,
        roleData, setRoleCurrentPage,
        permData, setPermCurrentPage,
        rolePermissionsLoading, loadRolePermissions,
        selectedRoleId, setSelectedRoleId, pageSize
    } = useRolePermissions();

    useEffect(() => {
        if (selectedRoleId != null) {
            loadRolePermissions(selectedRoleId);
        }
    }, [selectedRoleId, loadRolePermissions]);

    const selectedGroup = roleGroups.find((g) => g.roleId === selectedRoleId);
    const selectedRoleName = roleData?.data?.find((r) => r.id === selectedRoleId)?.name ?? "";
    const activeGroup = selectedGroup ?? {
        roleId: selectedRoleId ?? 0,
        roleName: selectedRoleName,
        permissions: [],
        recordMap: {},
    };

    if (loading && !roleData && !permData) {
        return (
            <div className="flex justify-center items-center h-64">
                <CircularProgress />
            </div>
        );
    }

    if (error) {
        return (
            <Typography color="error" className="text-center mt-8">
                Error al cargar los permisos de roles.
            </Typography>
        );
    }

    return (
        <div className="px-4" >
            <p className="text-black font-bold text-[14px] mb-1" > ROLES </p>
            <div className="flex gap-3 items-stretch" >
                <div className="w-78 shrink-0" >
                    <div className="pb-0" >

                        {
                            roleData ? (
                                <div className="space-y-3" >
                                    {
                                        roleData.data.map((role) => (
                                            <div
                                                key={role.id}
                                                onClick={() => setSelectedRoleId(role.id)}
                                                className={`px-3 py-3 rounded-lg cursor-pointer text-sm border-2 transition-colors ${selectedRoleId === role.id
                                                    ? "border-primary dark:bg-blue-900/40"
                                                    : "border-slate-100 hover:border-slate-300"
                                                    } ${savingRoleId === role.id ? "opacity-50" : ""}`}
                                            >
                                                <p className="text-black font-semibold" > {role.name} </p>
                                                <p className="text-xs" >{role.description}</p>

                                                <div className="flex gap-3 text-xs mt-3 border-t border-slate-200 pt-2" >
                                                    <div className="flex items-center gap-2" >
                                                        <Users size={16} />
                                                        <span >{role.countUsers} usuarios</span>
                                                    </div>
                                                    <div className="flex items-center gap-2" >
                                                        <KeyRound size={16} />
                                                        <span>{role.assignedPermissions} de {role.totalPermissions} permisos</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            ) : (
                                <div className="flex justify-center py-4" >
                                    <CircularProgress size={20} />
                                </div>
                            )}
                    </div>
                    {
                        roleData && (
                            <PaginatedFoot
                                sizeData={roleData.totalItems}
                                pageSize={6}
                                currentPage={roleData.currentPage}
                                totalPages={roleData.totalPages}
                                onPageChange={setRoleCurrentPage}
                            />
                        )
                    }
                </div>
                <div className="flex flex-1 flex-col rounded-lg border border-slate-200 dark:border-slate-700 min-w-0" >
                    <div className="flex flex-col p-4 gap-3">
                        <p className="text-black text-l font-semibold">Permisos {selectedRoleName}</p>
                        <p className="text-sm">{selectedRoleId === 1 || selectedRoleId === 2 ? "Función del sistema - solo lectura." : ""}</p>
                    </div>
                    {(selectedRoleId === 1 || selectedRoleId === 2) && (
                        <div className="flex px-4 py-2 gap-3 text-xs bg-slate-200">
                            <Lock size={15} /> Este es un rol de sistema, sus permisos estan bloqueados y no se pueden editar.
                        </div>
                    )}
                    <div className="pb-0" >
                        {
                            selectedRoleId ? (
                                rolePermissionsLoading ? (
                                    <PermissionGridSkeleton rows={5} />
                                ) : permData ? (
                                    <PermissionGrid
                                        allPermissions={permData.data}
                                        permissions={activeGroup.permissions}
                                        onChange={(newPermissions) => handlePermissionsChange(activeGroup, newPermissions)}
                                        disabled={savingRoleId === activeGroup.roleId}
                                    />
                                ) : (
                                    <div className="flex justify-center py-4" >
                                        <CircularProgress size={20} />
                                    </div>
                                )
                            ) : (
                                <p className="text-slate-500 dark:text-slate-400 text-sm" >
                                    Seleccione un rol para ver sus permisos.
                                </p>
                            )}
                    </div>
                    {
                        permData && selectedRoleId && (
                            <div className="mt-auto" >
                                <PaginatedFoot
                                    sizeData={permData.totalItems}
                                    pageSize={pageSize}
                                    currentPage={permData.currentPage}
                                    totalPages={permData.totalPages}
                                    onPageChange={setPermCurrentPage}
                                />
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}