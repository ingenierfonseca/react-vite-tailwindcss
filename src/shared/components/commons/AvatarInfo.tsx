import { User } from "lucide-react";

interface AvatarInfoProps {
    avatar?: string | null;
    firstName: string;
    lastName?: string;
    title?: string;
    subTitle?: string;
    className?: string;
    onClick?: () => void;
}

export default function AvatarInfo({ avatar, firstName, lastName, title, onClick }: AvatarInfoProps) {
    return (
        <button type="button" onClick={onClick} className={`min-w-0 text-left ${onClick ? 'cursor-pointer' : ''}`}>
            <span className="flex min-w-0 items-center gap-3">
                {avatar ? (
                    <img src={avatar} alt="" className="size-15 shrink-0 rounded-full object-cover" />
                ) : (
                    <span aria-hidden="true" className="flex size-15 shrink-0 items-center justify-center rounded-full bg-surface-muted text-sm font-semibold text-ink-muted">
                        {firstName.charAt(0)}{lastName!.charAt(0)}
                    </span>
                )}
                <span className="min-w-0">
                    <span className="block truncate font-medium text-ink">{firstName} {lastName}</span>
                    <span className="mt-1 block truncate text-xs text-ink-muted">
                        {title}
                    </span>
                </span>
            </span>
        </button>
    )
}

export function AvatarInfoMd({ avatar, firstName, lastName, title, onClick }: AvatarInfoProps) {
    return (
        <button type="button" onClick={onClick} className={`min-w-0 text-left ${onClick ? 'cursor-pointer' : ''}`}>
            <span className="flex min-w-0 items-center gap-3">
                {avatar ? (
                    <img src={avatar} alt="" className="size-10 shrink-0 rounded-full object-cover" />
                ) : (
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-sm font-semibold text-ink-muted border border-primary dark:border-primary-dark">
                        {firstName.charAt(0).toUpperCase()}{lastName!.charAt(0).toUpperCase()}
                    </span>
                )}
                <span className="min-w-0">
                    <span className="block truncate font-medium leading-none text-ink">{firstName} {lastName}</span>
                    <span className="mt-1 block truncate text-xs text-ink-muted leading-none">
                        {title}
                    </span>
                </span>
            </span>
        </button>
    )
}

export function AvatarInfoSmall({ avatar, firstName, title, className, onClick }: AvatarInfoProps) {
    return (
        <button
            className={`flex my-2 ${onClick ? 'cursor-pointer' : ''} ${className || ""}`}
            onClick={onClick}
        >
            <div className="shrink-0">
            {avatar && !avatar.includes('null') ? (
                <img src={avatar} className="w-10 h-10 rounded-full" />
            ) : (
                <div className="w-10 h-10 rounded-full p-2 bg-surface-muted flex items-center justify-center border border-primary dark:border-primary-dark">
                    <User className="w-10 h-10 text-ink-muted" />
                </div>
            )}
            </div>
            <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold px-2 text-ink hover:text-primary truncate">{firstName}</p>
                <p className="px-2 text-xs text-ink-muted truncate">{title}</p>
            </div>
        </button>
    )
}

export function AvatarInfoXS({ avatar, firstName, className, onClick }: AvatarInfoProps) {
    return (
        <button
            className={`flex my-2 items-center ${onClick ? 'cursor-pointer' : ''} ${className || ""}`}
            onClick={onClick}
        >
            <div className="shrink-0">
            {avatar && !avatar.includes('null') ? (
                <img src={avatar} className="w-10 h-10 rounded-full" />
            ) : (
                <div className="w-7 h-7 rounded-full p-1.5 bg-surface-muted flex items-center justify-center border border-primary dark:border-primary-dark">
                    <User className="w-7 h-7 text-ink-muted" />
                </div>
            )}
            </div>
            <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-semibold px-2 text-ink hover:text-primary truncate">{firstName}</p>
            </div>
        </button>
    )
}