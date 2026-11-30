import { useState, useEffect, useCallback } from "react";
import type { CatalogRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import type { GetParams } from "@/shared/base-service/baseCatalogService";
import type { PaginatedResponse } from "@/domain/paginatedResponse";

interface UseCatalogProps<T, TCreate = T, TUpdate = T> {
  repository: CatalogRepository<T, TCreate, TUpdate>;
  size?: number;
}

export function useGeneralCatalog<T, TCreate = T, TUpdate = T>({
  repository,
  size,
}: UseCatalogProps<T, TCreate, TUpdate>) {
  const [data, setData] = useState<PaginatedResponse<T>>();
  const [item, setItem] = useState<T>();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState<number[]>([]);

  const [openPopUp, setOpenPopUp] = useState(0);
  const [isOpenTransitionRight, setIsOpenTransitionRight] = useState(false);
  const [isOpenCreateOrEdit, setIsOpenCreateOrEdit] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params: GetParams = { page: currentPage, search, size };

    try {
      const response = await repository.list(params);
      setData(response);
      setPages(
        Array.from({ length: response?.totalPages || 0 }, (_, i) => i + 1)
      );
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [repository, currentPage, search, size]);

  useEffect(() => {
    load();
  }, [load]);

  // Acciones CRUD ya tipadas desde la interfaz del repositorio
  const createItem = useCallback(
    async (payload: TCreate) => {
      const created = await repository.create(payload);
      await load();
      return created;
    },
    [repository, load]
  );

  const updateItem = useCallback(
    async (id: number, payload: TUpdate) => {
      const updated = await repository.update(id, payload);
      await load();
      return updated;
    },
    [repository, load]
  );

  function openCreate(value: boolean) {
    if (value) {
      setIsOpenTransitionRight(true);
      setIsOpenCreateOrEdit(true);
    } else {
      setIsOpenTransitionRight(false);
      setTimeout(() => setIsOpenCreateOrEdit(false), 500);
    }
  }

  return {
    data,
    item,
    setItem,
    loading,
    error,
    search,
    setSearch,
    currentPage,
    setCurrentPage,
    pages,
    load,
    createItem,
    updateItem,
    openPopUp,
    setOpenPopUp,
    isOpenTransitionRight,
    isOpenCreateOrEdit,
    openCreate,
  };
}