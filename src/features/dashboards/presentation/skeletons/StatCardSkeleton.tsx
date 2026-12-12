import { Skeleton } from "@mui/material";

export default function StatCardSkeleton() {
    return (
        <div className="flex-1 bg-surface rounded-2xl p-6 border-border shadow-md /50">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <Skeleton variant="text" width="60%" height={20} />
                    <Skeleton variant="text" width="45%" height={44} />
                    <Skeleton variant="text" width="35%" height={18} />
                </div>
                <Skeleton variant="rounded" width={48} height={48} />
            </div>
        </div>
    );
}
