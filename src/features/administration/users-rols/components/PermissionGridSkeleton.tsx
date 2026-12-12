import { Skeleton } from "@mui/material";

interface PermissionGridSkeletonProps {
  rows?: number;
}

export default function PermissionGridSkeleton({ rows = 5 }: PermissionGridSkeletonProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-2 text-sm font-semibold text-ink">
              Recurso
            </th>
            <th className="text-center py-2 px-2 text-sm font-semibold text-ink">
              Ver
            </th>
            <th className="text-center py-2 px-2 text-sm font-semibold text-ink">
              Crear
            </th>
            <th className="text-center py-2 px-2 text-sm font-semibold text-ink">
              Editar
            </th>
            <th className="text-center py-2 px-2 text-sm font-semibold text-ink">
              Todo
            </th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr
              key={i}
              className="border-b border-slate-100 "
            >
              <td className="py-3 px-2">
                <Skeleton variant="text" width="65%" />
              </td>
              <td className="text-center py-3 px-2">
                <div className="flex justify-center">
                  <Skeleton variant="circular" width={20} height={20} />
                </div>
              </td>
              <td className="text-center py-3 px-2">
                <div className="flex justify-center">
                  <Skeleton variant="circular" width={20} height={20} />
                </div>
              </td>
              <td className="text-center py-3 px-2">
                <div className="flex justify-center">
                  <Skeleton variant="circular" width={20} height={20} />
                </div>
              </td>
              <td className="text-center py-3 px-2">
                <div className="flex justify-center">
                  <Skeleton variant="circular" width={20} height={20} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
