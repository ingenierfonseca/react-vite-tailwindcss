import type { AdminUser, UserRoleDashboard } from "@/domain/adminUser.type";
import { UserService } from "@/services/user/user.service";
import { usePermissions } from "@/shared/hooks/usePermissions";
import { useCallback, useEffect, useRef, useState } from "react";

type PanelState =
    | { type: "profile"; }
    | { type: "form"; }
    | { type: "others"; }
    | null;

export const useUsersRols = () => {
    const { can } = usePermissions();

    type ViewOption = "users" | "rols";
    const [selectedView, setSelectedView] = useState<ViewOption>("users")

    const [dashboardData, setDashboardData] = useState<UserRoleDashboard[]>([]);
    const [user, setUser] = useState<AdminUser>()
    const [panelVisible, setPanelVisible] = useState(false);
    const [panel, setPanel] = useState<PanelState>(null);
    const closeWaiters = useRef<Array<() => void>>([]);
    const closeTimer = useRef<number | null>(null);
    const animationFrame = useRef<number | null>(null);

    const resolveCloseWaiters = useCallback(() => {
        closeWaiters.current.splice(0).forEach((resolve) => resolve());
    }, []);

    useEffect(() => () => {
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
        resolveCloseWaiters();
    }, [resolveCloseWaiters]);

    const openCreate = () => {
        const usr = createEmptyUser();
        setUser(usr)
        showPanel({ type: "form" });
    };

    const openEdit = (usr: AdminUser) => {
        const snapshot = { ...usr };
        setUser(snapshot)
        showPanel({ type: "form" });
    };

    const showPanel = (nextPanel: NonNullable<PanelState>) => {
        if (closeTimer.current !== null) {
            window.clearTimeout(closeTimer.current);
            closeTimer.current = null;
            resolveCloseWaiters();
        }
        setPanel(nextPanel);
        if (!panelVisible) {
            if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
            animationFrame.current = window.requestAnimationFrame(() => {
                setPanelVisible(true);
                animationFrame.current = null;
            });
        }
    };

    const closePanel = (): Promise<void> => {
        setPanelVisible(false);
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);

        return new Promise((resolve) => {
            closeWaiters.current.push(resolve);
            closeTimer.current = window.setTimeout(() => {
                setPanel(null);
                setUser(createEmptyUser());
                closeTimer.current = null;
                resolveCloseWaiters();
            }, 500);
        });
    };

    const getDashboard = async () => {
        try {
            const res = await UserService.getDashboard()
            setDashboardData(res);
        } catch {
            setDashboardData([]);
        }
    }

    useEffect(() => {
        getDashboard();
    }, []);

    const createEmptyUser = (): AdminUser => ({
        id: 0,
        username: "",
        password: "",
        isActive: true,
        isUnlook: false,
        webPlatformAccess: true,
        mobilePlatformAccess: false,
        email: "",
        staffId: 0,
        roles: [],
        permissions: []
    });

    return {
        can,
        closePanel,
        dashboardData,
        openCreate,
        openEdit,
        panel,
        panelVisible,
        selectedView,
        setSelectedView,
        user
    }
}