import { useEffect } from "react";
import { Checkbox, Switch } from "@mui/material";
import { Info, LockKeyholeOpen, Monitor, MonitorSmartphone, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import { useUser } from "../hooks/useUser";
import type { AdminUser } from "../../../../domain/adminUser.type";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import ButtonSaveApp, { CancelButtonApp } from "@/shared/components/commons/ButtonSaveApp";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import { PaginatedAutocomplete } from "@/shared/components/pagination-data/PaginatedAutocomplete";
import { StaffService } from "@/services/staff/staff.service";
import type { Staff } from "@/domain/staff.type";

interface UserFormProps {
    itemParam?: AdminUser;
    onClose: () => void;
    reload: () => void;
}

export default function UserForm({ itemParam, onClose, reload }: UserFormProps) {
    const {
        item, setItem, loading, save,
        password, resetPassword, roles,
        selectedRoleIds, setSelectedRoleIds,
        loadUserRoles, resetItem,
        staff, setStaff, avatarUrl
    } = useUser();

    const isEditing = !!itemParam?.id;

    useEffect(() => {
        if (itemParam) {
            setItem(itemParam);
            if (itemParam.id) loadUserRoles(itemParam.id);
        } else {
            resetItem();
        }
    }, [itemParam]);

    const handleSave = async () => {
        const response = await save();
        if (response) { reload(); onClose(); }
    };

    const toggleRole = (roleId: number) => {
        setSelectedRoleIds((prev) =>
            prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId]
        );
    };

    return (
        <PageRightComponent
            title={isEditing ? "Editar Usuario" : "Nuevo Usuario"}
            onClose={onClose}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 py-3">
                    {item.id <= 0 && (
                        <PaginatedAutocomplete
                            label="Empleado"
                            disabled={item.id > 0}
                            value={item ? item.staffId : undefined}
                            onChange={(value, it) => {
                                setItem({ ...item, staffId: value })
                                setStaff(it!)
                                console.log("staff", it)
                            }}
                            fetchData={StaffService.get}
                            getValue={(item) => item.id}
                            getLabel={(item) => `${item.firstName.trim()} ${item.lastName.trim()}`}
                        />
                    )}

                    {item.staffId <= 0 && (<div className="flex p-4 gap-3 rounded bg-red-100">
                        <Info className="text-red-500" />No se ha seleccionado ningun empleado
                    </div>)}

                    {staff && (
                        <AvatarInfoCard
                            staff={staff}
                            avatar={avatarUrl(staff!)!}
                        />
                    )}

                    <div className="flex gap-3">
                        <TextFieldApp
                            label="Usuario"
                            value={item.username}
                            onChange={(value) => setItem({ ...item, username: value })}
                        />

                        {/*<TextFieldApp
                            label="Email"
                            value={item.email}
                            onChange={(value) => setItem({ ...item, email: value })}
                        />*/}

                        {!isEditing && (
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                                    Contraseña temporal
                                </p>
                                <div className="flex gap-2 items-center">
                                    <input
                                        type="text"
                                        readOnly
                                        value={password}
                                        className="flex-1 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 bg-slate-100 dark:bg-slate-800 text-sm dark:text-slate-200"
                                    />
                                    <button
                                        type="button"
                                        onClick={resetPassword}
                                        className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                                        title="Regenerar contraseña"
                                    >
                                        <RefreshCw size={18} className="text-slate-500" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>



                    <div className="flex gap-3">
                        <div className="flex-1 flex flex-col gap-3">
                            <div className="flex gap-3 text-black text-lg font-semibold items-center">
                                <MonitorSmartphone className="text-primary" size={28} />
                                Plataformas habilitadas
                            </div>
                            <div className="flex items-center p-2 space-x-2 rounded-lg border-2 border-slate-200">
                                <Monitor className="bg-slate-200 p-2 rounded-lg" size={40} />
                                <div>
                                    <p className="text-md text-black font-medium">Aplicación Web</p>
                                    <p className="text-xs">Acceso desde navegador</p>
                                </div>
                                <Switch
                                    checked={item.webPlatformAccess}
                                    onChange={(e) => setItem({ ...item, webPlatformAccess: e.target.checked })}
                                />
                            </div>
                            <div className="flex items-center p-2 space-x-2 rounded-lg border-2 border-slate-200">

                                <Smartphone className="bg-slate-200 p-2 rounded-lg" size={40} />
                                <div>
                                    <p className="text-md text-black font-medium">Aplicación Mobile</p>
                                    <p className="text-xs">Acceso desde dispositivos móviles</p>
                                </div>
                                <Switch
                                    checked={item.mobilePlatformAccess}
                                    onChange={(e) => setItem({ ...item, mobilePlatformAccess: e.target.checked })}
                                />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-3">
                            <div className="flex gap-3 text-black text-lg font-semibold items-center">
                                <ShieldCheck className="text-primary" size={28} />
                                Roles
                            </div>
                            <div className="flex flex-col gap-2">
                                {roles.map((role) => (
                                    <div className="flex bg-primary/10 rounded-lg"
                                        key={role.id}
                                    >
                                        <div className="flex items-center">
                                            <Checkbox
                                                checked={selectedRoleIds.includes(role.id)}
                                                onChange={() => toggleRole(role.id)}
                                            />
                                            <p className="text-primary font-semibold">{role.name}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    <div>
                        <div className="flex mb-3 gap-3 text-black text-lg font-semibold items-center">
                            <LockKeyholeOpen className="text-primary" size={28} />
                            Estado del usuario
                        </div>
                        <div className="flex">
                            <Switch
                                checked={item.isActive}
                                onChange={(e) => setItem({ ...item, isActive: e.target.checked })}
                            />
                            <p>Activar Usuario</p>
                        </div>
                        <div className="flex">
                            <Switch
                                checked={item.isUnlook}
                                onChange={(e) => setItem({ ...item, isUnlook: e.target.checked })}
                            />
                            <p>Desbloquear Usuario</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-6">
                    <CancelButtonApp
                        label="Cancelar"
                        onClick={onClose}
                     />
                    <ButtonSaveApp className="flex-1" label="Usuario" onClick={handleSave} loading={loading} />
                </div>
            </fieldset>
        </PageRightComponent>
    );
}

interface AvatarInfoCardProps {
    avatar: string,
    staff: Staff
}
export function AvatarInfoCard({ avatar, staff }: AvatarInfoCardProps) {
    return (
        <div className="min-w-0 text-left bg-slate-50 p-4 rounded-lg border-t-4 border-primary cursor-pointer">
            <span className="flex min-w-0 items-center gap-3">
                {avatar ? (
                    <img src={avatar} alt="" className="size-15 shrink-0 rounded-full object-cover" />
                ) : (
                    <span aria-hidden="true" className="flex size-15 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold text-black dark:bg-slate-800 dark:text-slate-300">
                        {staff.firstName.charAt(0)}{staff.lastName!.charAt(0)}
                    </span>
                )}
                <span className="min-w-0">
                    <span className="block truncate text-xl text-black font-medium leading-none">{staff.firstName} {staff.lastName}</span>
                    <span className="mt-1 block truncate text-md text-slate-500 leading-none">
                        {staff.dni}
                    </span>
                </span>
            </span>
        </div>
    )
}