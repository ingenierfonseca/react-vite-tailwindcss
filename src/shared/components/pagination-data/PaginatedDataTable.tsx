import type React from "react";
import { FilePlus2, ArrowUpDown } from "lucide-react";
import EmptyData from "../commons/EmptyData";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import type { Header } from "@/domain/header.type";
import PaginatedFoot from "./PaginatedFoot";
import SearchApp from "../commons/SearchApp";
import { ButtonApp } from "../commons/ButtonSaveApp";
import DropDownApp from "../commons/DropDownApp";
import type { DropDownAppModel } from "@/domain/dropdownapp.type";

interface DataTableProps<T> {
  columns: Header[]
  pagination?: PaginatedResponse<T>
  onPageChange: (page: number) => void
  children: React.ReactElement
}
export default function PaginatedDataTable<T>({
  columns,
  pagination,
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
              sizeData={pagination.totalItems}
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              pageSize={pagination.pageSize}
              onPageChange={onPageChange}
            />
          )}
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

  //
  onClick?: () => void
  bntLabel?: string
  btnVisible?: boolean

  // Búsqueda controlada desde el padre; si no se pasa onSearchChange, no se muestra el buscador
  search?: string
  onSearchChange?: (value: string) => void
  searchLabel?: string
}

const alignmentClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const sizeOptions: DropDownAppModel[] = [
  { id: 1, value: "5" },
  { id: 2, value: "8" },
  { id: 3, value: "10" },
  { id: 4, value: "15" },
  { id: 5, value: "20" }
];

export function PaginatedTable<TData>({
  data,
  columns,
  getRowId,
  pagination,
  onPageChange,
  onPageSizeChange,
  sortBy = null,
  sortDirection = null,
  onSortChange,
  isLoading = false,
  isError = false,
  errorMessage = "Ocurrió un error al cargar los datos.",
  emptyMessage = "No hay registros para mostrar.",
  onRowClick,
  onClick,
  bntLabel = "",
  btnVisible = true,
  search = "",
  onSearchChange,
  searchLabel = "Buscar",
  className = "",
}: PaginatedDataTableProps<TData>) {
  const { page, pageSize, totalItems } = pagination;
  const totalPages = Math.max(1, pagination.totalPages ?? Math.ceil(totalItems / pageSize));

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
      className={`w-full flex flex-col border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      {/* Contenedor scrollable horizontal para pantallas pequeñas */}
      <div className="overflow-x-auto">
        <div className="flex p-3 gap-3">
          {onSearchChange && (
            <SearchApp label={searchLabel} value={search} onChange={onSearchChange} />
          )}
          <DropDownApp
            id="client-gender"
            ariaLabelledBy="client-gender-label"
            title=""
            data={sizeOptions}
            value={sizeOptions.find((p) => p.value === pagination.pageSize?.toString())?.id ?? ""}
            required
            className="w-15"
            onChange={(value) => {
              const item = sizeOptions.find((item) => item.id === Number(value));
              if (item) onPageSizeChange?.(Number(item.value));
            }}
          />

          {btnVisible &&
            <ButtonApp
              label={bntLabel}
              onClick={onClick!}
              className="ml-auto"
            />}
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

      <div className="mt-auto" >
        <PaginatedFoot
          sizeData={data.length}
          currentPage={page}
          totalPages={totalPages}
          pageSize={pageSize}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
}