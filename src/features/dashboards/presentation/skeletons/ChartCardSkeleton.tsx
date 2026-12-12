import { Skeleton } from "@mui/material";

export default function ChartCardSkeleton() {
    return (
        <section className="w-full rounded-2xl border border-border bg-surface  p-6 shadow-xs" aria-hidden="true">
            <div className="flex items-center gap-3">
                <Skeleton variant="rounded" width={40} height={40} />
                <div className="flex-1">
                    <Skeleton width="50%" height={24} />
                    <Skeleton width="30%" height={16} />
                </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[0, 1, 2].map((index) => (
                    <div key={index}>
                        <Skeleton width="60%" height={14} />
                        <Skeleton width="40%" height={36} />
                    </div>
                ))}
            </div>

            <div className="mt-6 h-65 w-full">
                <Skeleton variant="rounded" width="100%" height="100%" />
            </div>
        </section>
    );
}
