import { CircularProgress } from "@mui/material";
import { Edit, Save, X } from "lucide-react";

interface ButtonSaveAppProps {
    onClick: () => void
    loading?: boolean
    label?: string
    className?: string
    disabled?: boolean
    children?: React.ReactNode
    saveText?: string
    loadingText?: string
}
export default function ButtonSaveApp({ label, children, onClick, loading, className, disabled = false, saveText, loadingText }: ButtonSaveAppProps) {
    return (
        <button
            onClick={disabled || loading ? undefined : onClick}
            disabled={disabled || loading}
            className={`${className}
                flex items-center justify-center gap-2 disabled:opacity-50
                bg-primary px-3 py-2 text-sm text-white font-medium rounded-lg
                ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90 hover:text-white/70 cursor-pointer'}
            `}
        >
            {children && children}
            {loading ? (
                <>
                    <CircularProgress size={20} color="inherit" />
                    <span>{loadingText ?? "Guardando..."}</span>
                </>
            ) : (
                <>
                    <Save size={20} />
                    <span>{saveText ?? `Guardar ${label}`}</span>
                </>
            )}
        </button>
    )
}

interface SubmitSaveAppProps {
    loading: boolean
    label: string
    className?: string
    disabled?: boolean
    children?: React.ReactNode
}
export function SubmitSaveApp({ label, children, loading, className, disabled = false }: SubmitSaveAppProps) {
    return (
        <button
            disabled={disabled}
            type="submit"
            className={`${className} 
                flex items-center justify-center gap-2 disabled:opacity-50
                mt-4 bg-primary px-4 py-2 text-white rounded-sm 
                self-end transition-all
                ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/70 hover:text-white/70 cursor-pointer'}
            `}
        >
            {children && children}
            {loading ? (
                <>
                    <CircularProgress size={20} color="inherit" />
                    <>Guardando...</>
                </>
            ) : (
                <>{`Guardar ${label}`}</>
            )}
        </button>
    )
}

export function ButtonApp({ label, onClick, className, disabled = false }: ButtonSaveAppProps) {
    return (
        <button
            onClick={disabled ? undefined : onClick}
            disabled={disabled}
            className={`${className}
                flex items-center justify-center disabled:opacity-50
                bg-primary px-4 py-2 text-white rounded-lg
                hover:bg-primary/90 hover:text-white/70 cursor-pointer
            `}
        >{label}
        </button>
    )
}

export function CancelButtonApp({ label, onClick, disabled = false }: ButtonSaveAppProps) {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className="flex items-center justify-center gap-2 rounded-lg border border-primary text-sm text-ink-muted font-medium px-3 py-2 cursor-pointer hover:bg-surface-muted dark:border-primary-dark"
        >
            <X />
            {label}
        </button>
    )
}

export function EditIconButtonApp({ onClick }: ButtonSaveAppProps) {
    return (
        <button type="button" onClick={onClick} className="rounded-full text-ink-muted border border-border p-1.5 hover:border-gray-400 dark:hover:border-slate-800 cursor-pointer">
            <Edit size={16} />
        </button>
    )
}
