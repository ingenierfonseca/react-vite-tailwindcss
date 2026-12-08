import { useState, useRef, useEffect } from "react";
import { Menu, LogOut, Bell, Sun, Moon, Monitor, Maximize, Minimize, Check, type LucideIcon } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { routesConfig } from "../../routes/routesConfig";
import { useAuth } from "../../../features/auth/presentation/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { ASSETS_URLS } from "@/config/constants";
import { useAppLanguage } from "@/core/i18n/useAppLanguage";
import { getBaseLanguage, getLanguageIconSrc } from "@/core/i18n/language-utils";
import { useThemeMode } from "@/core/theme/useThemeMode";
import type { ThemeMode } from "@/core/theme/theme-context";

interface HeaderProps {
    onToggle: () => void;
    collapsed: boolean
}

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: LucideIcon }[] = [
    { value: "light", label: "Claro", icon: Sun },
    { value: "dark", label: "Oscuro", icon: Moon },
    { value: "system", label: "Sistema", icon: Monitor },
];

function Header({onToggle}: HeaderProps) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { mode, setMode } = useThemeMode();
    const { language, setLanguage, languages, isLoading, isError, retry } = useAppLanguage();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [themeOpen, setThemeOpen] = useState(false);
    const [languageOpen, setLanguageOpen] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const themeRef = useRef<HTMLDivElement>(null);
    const languageRef = useRef<HTMLDivElement>(null);

    /*const currentRoute = routesConfig.find(
        (r) => r.path === location.pathname
    );*/

    const currentLanguage = languages.find((item) => item.code === language);
    const canUseFullscreen = document.fullscreenEnabled;

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (dropdownRef.current && !dropdownRef.current.contains(target)) {
                setDropdownOpen(false);
            }
            if (themeRef.current && !themeRef.current.contains(target)) {
                setThemeOpen(false);
            }
            if (languageRef.current && !languageRef.current.contains(target)) {
                setLanguageOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const handleFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
    }, []);

    const toggleFullscreen = async () => {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await document.documentElement.requestFullscreen();
            }
        } catch {
            // The browser rejected the request, so the state stays unchanged.
        }
    };

    const handleSelectTheme = (value: ThemeMode) => {
        setMode(value);
        setThemeOpen(false);
    };

    const handleSelectLanguage = (code: string) => {
        setLanguage(code);
        setLanguageOpen(false);
    };

    const handleLogout = async () => {
        setDropdownOpen(false);
        await logout();
        navigate("/login", { replace: true });
    };

    const userInitials = user?.userName
        ? user.userName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
        : "AD";

    return(
        <div className="dark:bg-slate-900/80 backdrop-blur-xl border-b
            border-slate-200/50 dark:border-slate-700/50 md:px-3 lg:px-6 py-2">
            <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-4`}>
                    <button className="hamburger-menu p-1 rounded-lg
                        border border-slate-300 hover:border-slate-400 dark:hover:bg-slate-800 transition-colors"
                        onClick={onToggle}>
                        <Menu className="w-5 h-5" />
                    </button>
                    {/*<div className="px-0 sm:px-4">
                        <p className="text-xl hover:text-primary font-medium">{currentRoute?.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{currentRoute?.description}</p>
                    </div>*/}
                </div>

                {/* User dropdown */}
                <div className="relative flex gap-3" ref={dropdownRef}>
                    <div className={`flex items-center space-x-6`}>
                        <div className="relative" ref={themeRef}>
                            <button className="hover:text-primary dark:text-slate-300
                                transition-colors"
                                aria-label="Tema"
                                onClick={() => setThemeOpen((prev) => !prev)}>
                                <Sun className="w-5 h-5" />
                            </button>

                            {themeOpen && (
                                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl py-1 z-10000">
                                    {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                                        <button
                                            key={value}
                                            onClick={() => handleSelectTheme(value)}
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                        >
                                            <Icon className="size-4" />
                                            <span className="flex-1 text-left">{label}</span>
                                            {mode === value && <Check className="size-4 text-primary" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button className="hover:text-primary dark:text-slate-300
                            transition-colors">
                            <Bell className="w-5 h-5" />
                        </button>

                        {canUseFullscreen && (
                            <button className="hover:text-primary dark:text-slate-300
                                transition-colors"
                                aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
                                onClick={toggleFullscreen}>
                                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                            </button>
                        )}

                        <div className="relative" ref={languageRef}>
                            <button
                                onClick={() => setLanguageOpen((prev) => !prev)}
                                className="flex items-center gap-2 p-2 rounded-xl hover:text-primary transition-colors"
                            >
                                {currentLanguage && (
                                    <img className="rounded-full w-5" src={getLanguageIconSrc(currentLanguage.icon)} alt={currentLanguage.nativeName} />
                                )}
                                {getBaseLanguage(language).toUpperCase()}
                            </button>

                            {languageOpen && (
                                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl py-1 z-10000">
                                    {isLoading && (
                                        <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">Cargando idiomas...</p>
                                    )}
                                    {isError && (
                                        <div className="px-3 py-2 text-sm">
                                            <p className="text-red-600 dark:text-red-400">No se pudieron cargar los idiomas</p>
                                            <button onClick={retry} className="mt-1 text-primary hover:underline">Reintentar</button>
                                        </div>
                                    )}
                                    {!isLoading && !isError && languages.length === 0 && (
                                        <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">Sin idiomas disponibles</p>
                                    )}
                                    {languages.map((item) => (
                                        <button
                                            key={item.code}
                                            onClick={() => handleSelectLanguage(item.code)}
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                        >
                                            <img className="rounded-full w-5" src={getLanguageIconSrc(item.icon)} alt="" />
                                            <span className="flex-1 text-left">{item.nativeName}</span>
                                            {item.code === language && <Check className="size-4 text-primary" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <Avatar size="sm">
                            <AvatarImage src={`${ASSETS_URLS.staffAvatars}${user?.avatar}`} alt={user?.userName || "Usuario"} />
                            <AvatarFallback className="text-xs bg-primary/10 text-primary">
                                {userInitials}
                            </AvatarFallback>
                        </Avatar>
                        <span className="hidden sm:block text-sm font-medium text-slate-700 dark:text-slate-300">
                            {user?.userName || "Usuario"}
                        </span>
                    </button>

                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl py-1 z-10000">
                            <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                                    {user?.userName || "Usuario"}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                    {user?.email || ""}
                                </p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                            >
                                <LogOut className="size-4" />
                                Cerrar Sesión
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Header;
