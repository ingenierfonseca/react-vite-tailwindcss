import { Navigate } from "react-router";
import UserForm from "./components/UserForm";
import { PermissionAction, PermissionResource } from "../../../domain/permission.enum";
import { PageComponentBasic } from "@/shared/components/commons/PageComponent";
import { ButtonApp } from "@/shared/components/commons/ButtonSaveApp";
import UsersTab from "./components/UsersTab";
import { SlideOverPanel } from "@/shared/components/commons/SlideOverPanel";
import { useUsersRols } from "./hooks/useUsersRols";
import RolPermissionsTab from "./components/RolPermissionsTab";
import { DashboardCardV3 } from "@/shared/components/dashboard/DashboardCard";
import { Users } from "lucide-react";

const RESOURCE = PermissionResource.Users;

export default function UsersRolsPage() {
    const {
        can,
        closePanel,
        dashboardData,
        openCreate,
        openEdit,
        panel,
        panelVisible,
        selectedView,
        setSelectedView,
        user,
    } = useUsersRols()

    if (!can(PermissionAction.View, RESOURCE)) {
        return <Navigate to="/not-found" replace />;
    }

    return (
        <PageComponentBasic
            title="Usuarios y Roles"
            description="Administra quién puede iniciar sesión en aqui y qué acciones puede realizar cada rol."
            renderMetrics={
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-3">
                    {dashboardData && dashboardData.map((dashboard, index) => (
                        <DashboardCardV3
                            key={`${dashboard.title}-${index}`}
                            title={dashboard.title}
                            value={dashboard.value}
                            description={dashboard.description}
                            additionalInfo={dashboard.additionalInfo}
                            icon={<Users className="text-secondary dark:text-secondary-foreground" size={20} />} />
                    )
                    )}
                </div>
            }
        >
            <div className="flex px-4 py-2">
                <div className="flex gap-2 w-fit h-fit p-1  rounded-lg bg-surface-muted">
                    <ButtonTab
                        label="Usuarios"
                        count={2}
                        active={selectedView == "users"}
                        onClick={() => setSelectedView('users')} />
                    <ButtonTab
                        label="Roles y Permisos"
                        count={40}
                        active={selectedView == "rols"}
                        onClick={() => setSelectedView('rols')} />
                </div>
                <ButtonApp
                    label="Crear usuario"
                    className="flex h-8 m-0 ml-auto"
                    onClick={() => { openCreate(); }} />
            </div>

            <div hidden={selectedView != 'users'}><UsersTab openEdit={openEdit} /></div>
            <div hidden={selectedView != 'rols'}><RolPermissionsTab /></div>

            {panel && (
                <SlideOverPanel
                    open={panelVisible}
                    ariaLabel={panel!.type === "form" ? "Agregar Usuario" : "Ver Usuario"}
                    onClose={closePanel}
                >
                    {panel!.type === "form" && (
                        <UserForm
                            itemParam={user}
                            reload={() => { }}
                            onClose={closePanel} />
                    )}
                </SlideOverPanel>
            )}
        </PageComponentBasic>
    );
}

interface ButtonTabProps {
    label: string
    count: number
    active: boolean
    onClick: () => void
}

function ButtonTab({ label, count, active, onClick }: ButtonTabProps) {
    return (
        <button onClick={onClick}
            className={`flex gap-3 py-1 px-2 items-center rounded-lg 
            ${active ? "bg-surface" : "hover:bg-surface/50"} text-sm text-secondary dark:text-ink font-medium cursor-pointer`}>
            {label}
            <span className={`w-4 h-4 leading-none flex items-center justify-center 
                ${active ? "bg-secondary text-secondary-foreground" : "bg-surface-muted"}  text-[13px]  rounded-full`}>
                {count}
            </span>
        </button>
    )
}

