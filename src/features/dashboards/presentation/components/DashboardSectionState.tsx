import { RotateCcw } from "lucide-react";

interface SectionErrorProps {
    message: string;
    onRetry: () => void;
}

export function SectionError({ message, onRetry }: SectionErrorProps) {
    return (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
            <span>{message}</span>
            <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 rounded-lg border border-red-300 px-3 py-1.5 font-medium hover:bg-red-100 dark:border-red-800 dark:hover:bg-red-900/40"
            >
                <RotateCcw className="size-4" />
                Reintentar
            </button>
        </div>
    );
}

export function SectionEmpty({ message }: { message: string }) {
    return (
        <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center text-sm text-ink-muted ">
            {message}
        </div>
    );
}
