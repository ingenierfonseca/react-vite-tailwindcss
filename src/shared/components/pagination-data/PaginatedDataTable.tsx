import type React from "react";
import { ChevronLeft, ChevronRight, FilePlus2, ArrowUpDown } from "lucide-react";
import EmptyData from "../commons/EmptyData";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import type { Header } from "@/domain/header.type";
import PaginatedFoot from "./PaginatedFoot";
import SearchApp from "../commons/SearchApp";

interface DataTableProps<T> {
  columns: Header[]
  pagination?: PaginatedResponse<T>
  pages: number[]
  onPageChange: (page: number) => void
  children: React.ReactElement
}
export default function PaginatedDataTable<T>({
  columns,
  pagination,
  pages,
  onPageChange,
  children
}: DataTableProps<T>) {
  return (
    <>
      {pagination?.totalItems === 0 ? (
        <EmptyData
          icon={<FilePlus2 />}
          label="Recurso"
          gender="masculine"
          canCreate={false}
          click={() => { }} />
      ) : (
        <div className="w-full mt-4 overflow-hidden">
          {/* Encabezados */}
          <div className="flex bg-slate-50 dark:bg-slate-700/50 py-2 px-4 gap-2">
            {columns.map((col) => (
              <div
                key={col.header}
                className={`${col.className} text-sm font-semibold text-slate-700 dark:text-slate-100`}
              >
                {col.header}
              </div>
            ))}
            <div className="flex-1 text-right">Acciones</div>
          </div>

          {children}

          {/* Paginación */}
          {pagination && (
            <PaginatedFoot
              sizeData={pagination.pageSize}
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={onPageChange}
            />
          )}
          {/*pagination && (<div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-600">
                        <span className="text-xs text-slate-400 dark:text-slate-400">
                            Mostrando {Math.min(((pagination.data?.length) ?? 0), Number(pagination.pageSize) || 0)} de {Number(pagination.totalItems) || 0}
                        </span>
                        <div className="flex gap-2">
                            <PaginationButton
                                disabled={pagination.currentPage === 1}
                                onClick={() => onPageChange(pagination.currentPage - 1)}
                            >
                                <ChevronLeft size={16} />
                            </PaginationButton>
                            {pages.map(page => (
                                <PaginationButton
                                    key={page}
                                    onClick={() => onPageChange(page)}
                                    active={page === pagination.currentPage}
                                >
                                    <span className="text-sm">{page}</span>
                                </PaginationButton>
                            ))}
                            <PaginationButton
                                disabled={pagination.currentPage === pagination.totalPages}
                                onClick={() => onPageChange(pagination.currentPage + 1)}
                            >
                                <ChevronRight size={16} />
                            </PaginationButton>
                        </div>
                    </div>)*/}
        </div>
      )}
    </>
  );
};

export type SortDirection = "asc" | "desc" | null;

export interface ColumnDef<TData> {
  id: string;
  header: React.ReactNode;
  accessorKey?: keyof TData;
  cell?: (row: TData, rowIndex: number) => React.ReactNode;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
}

export interface PaginationMeta {
  page: number;        // 1-based index
  pageSize: number;
  totalItems: number;
  totalPages?: number;
}

export interface PaginatedDataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  getRowId: (row: TData, index: number) => string | number;
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];

  // Ordenamiento opcional (controlado desde padre para server-side o local)
  sortBy?: string | null;
  sortDirection?: SortDirection;
  onSortChange?: (columnId: string, nextDirection: SortDirection) => void;

  // Estados de UI
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  emptyMessage?: string;

  // Interacción de fila
  onRowClick?: (row: TData) => void;
  className?: string;
}

const alignmentClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function PaginatedTable<TData>({
  data,
  columns,
  getRowId,
  pagination,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50],
  sortBy = null,
  sortDirection = null,
  onSortChange,
  isLoading = false,
  isError = false,
  errorMessage = "Ocurrió un error al cargar los datos.",
  emptyMessage = "No hay registros para mostrar.",
  onRowClick,
  className = "",
}: PaginatedDataTableProps<TData>) {
  const { page, pageSize, totalItems } = pagination;
  const totalPages = Math.max(1, pagination.totalPages ?? Math.ceil(totalItems / pageSize));

  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, page * pageSize);

  const handleSort = (col: ColumnDef<TData>) => {
    if (!col.sortable || !onSortChange) return;

    let next: SortDirection = "asc";
    if (sortBy === col.id) {
      if (sortDirection === "asc") next = "desc";
      else if (sortDirection === "desc") next = null;
    }
    onSortChange(col.id, next);
  };

  return (
    <div
      className={`w-full border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      {/* Contenedor scrollable horizontal para pantallas pequeñas */}
      <div className="overflow-x-auto">
        <div className="p-3">
          <SearchApp label="Nombre de usuario" value="" onChange={() => { }} />
        </div>
        <table className="w-full border-collapse text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
            <tr>
              {columns.map((col) => {
                const isSorted = sortBy === col.id && sortDirection !== null;
                const alignClass = alignmentClasses[col.align ?? "left"];

                return (
                  <th
                    key={col.id}
                    scope="col"
                    className={`px-4 py-3.5 select-none ${alignClass} ${col.className ?? ""}`}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col)}
                        className={`inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider transition-colors hover:text-slate-900 dark:hover:text-white ${col.align === "right" ? "flex-row-reverse" : ""
                          }`}
                      >
                        <span>{col.header}</span>
                        {!isSorted && <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />}
                        {isSorted && <ArrowUpDown className="h-3.5 w-3.5" />}
                        {/*isSorted && sortDirection === "asc" && <ArrowUpDown className="h-3.5 w-3.5" />}
                        {isSorted && sortDirection === "desc" && <ArrowDown className="h-3.5 w-3.5" />*/}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-700/80">
            {/* Estado de carga (Skeleton) */}
            {isLoading &&
              Array.from({ length: Math.min(pageSize, 5) }).map((_, idx) => (
                <tr key={`skeleton-${idx}`} className="animate-pulse">
                  {columns.map((col) => (
                    <td key={col.id} className="px-4 py-3.5">
                      <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
                    </td>
                  ))}
                </tr>
              ))}

            {/* Estado de error */}
            {!isLoading && isError && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-sm text-red-600 dark:text-red-400"
                >
                  {errorMessage}
                </td>
              </tr>
            )}

            {/* Estado vacío */}
            {!isLoading && !isError && data.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {/* Filas reales */}
            {!isLoading &&
              !isError &&
              data.map((row, rowIndex) => (
                <tr
                  key={getRowId(row, rowIndex)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${onRowClick ? "cursor-pointer" : ""
                    }`}
                >
                  {columns.map((col) => {
                    const alignClass = alignmentClasses[col.align ?? "left"];
                    const content = col.cell
                      ? col.cell(row, rowIndex)
                      : col.accessorKey
                        ? String(row[col.accessorKey] ?? "")
                        : null;

                    return (
                      <td
                        key={col.id}
                        className={`px-4 py-3 text-slate-700 dark:text-slate-200 ${alignClass} ${col.className ?? ""
                          }`}
                      >
                        {content}
                      </td>
                    );
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Footer de paginación */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400 sm:flex-row">
        <div className="flex items-center gap-3">
          <span>
            Mostrando <strong>{startItem}</strong>–<strong>{endItem}</strong> de{" "}
            <strong>{totalItems}</strong>
          </span>

          {onPageSizeChange && (
            <label className="inline-flex items-center gap-1.5">
              <span>Filas:</span>
              <select
                value={pageSize}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 focus:border-slate-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
              >
                {pageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <nav aria-label="Paginación de tabla" className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1 || isLoading}
            onClick={() => onPageChange(page - 1)}
            aria-label="Página anterior"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <span className="px-2.5 py-1 font-medium text-slate-800 dark:text-slate-200">
            Página {page} de {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages || isLoading}
            onClick={() => onPageChange(page + 1)}
            aria-label="Página siguiente"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </div>
  );
}