import {
  Autocomplete,
  TextField,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "lucide-react";
import { useAsyncAutocomplete } from "@/shared/hooks/useAsyncAutoComplete";

type Props<T> = {
  label: string;
  value?: string | number | null;
  disabled?: boolean;
  onChange?: (value: any, item: T | null) => void;
  fetchData: (params: {
    page: number;
    search: string;
  }) => Promise<{
    data: T[];
    currentPage: number;
    totalPages: number;
  }>;
  getValue: (item: T) => string | number;
  getLabel: (item: T) => string;
  /** Selecciona la primera opción al cargar, una sola vez por montaje, si no hay valor. */
  autoSelectFirst?: boolean;
};

export function PaginatedAutocomplete<T>({
  label,
  value,
  disabled,
  onChange,
  fetchData,
  getValue,
  getLabel,
  autoSelectFirst = false,
}: Props<T>) {
  const {
    options,
    debouncedSetSearch,
    loading,
    hasMore,
    loadNextPage,
  } = useAsyncAutocomplete({
    fetchData,
    getValue,
    getLabel,
  });

  const [selected, setSelected] = useState<any>(null);
  const hasAutoSelected = useRef(false);

  useEffect(() => {
    if (!autoSelectFirst || hasAutoSelected.current) return;
    if (value) {
      hasAutoSelected.current = true;
      return;
    }
    if (options.length === 0) return;

    const first = options[0];
    hasAutoSelected.current = true;
    setSelected(first);
    onChange?.(first.value, first.raw ?? null);
  }, [autoSelectFirst, value, options, onChange]);
  const lastSyncedValueRef = useRef<string | number | null | undefined>(undefined);

  // 🔥 Manejo PRO de valores externos
  useEffect(() => {
    if (!value) {
      setSelected(null);
      if (lastSyncedValueRef.current !== null) {
        lastSyncedValueRef.current = null;
        onChange?.(null, null);
      }
      return;
    }

    const found = options.find(o => o.value === value);
    if (found) {
      setSelected(found);
      if (lastSyncedValueRef.current !== value) {
        lastSyncedValueRef.current = value;
        onChange?.(found.value, found.raw || null);
      }
    }
  }, [value, options, onChange]);

  return (
    <Autocomplete
      className="flex-1"
      options={options}
      value={selected}
      loading={loading}
      disabled={disabled}

      onChange={(_, newValue) => {
        setSelected(newValue);
        onChange?.(newValue?.value, newValue?.raw || null);
      }}

      onInputChange={(_, val, reason) => {
        if (reason === 'input') {
          debouncedSetSearch(val);
        }

        if (reason === 'clear') {
          debouncedSetSearch("");
        }
      }}

      getOptionLabel={(option) => option.label}

      isOptionEqualToValue={(option, val) =>
        option.value === val.value
      }

      slotProps={{
        listbox: {
          style: { maxHeight: 300, overflow: 'auto' },
          onScroll: (e: React.UIEvent<HTMLUListElement>) => {
            const listbox = e.currentTarget;
            const isBottom =
              listbox.scrollTop + listbox.clientHeight >=
              listbox.scrollHeight - 10;

            if (isBottom && hasMore && !loading) {
              loadNextPage();
            }
          },
        },
        paper: {
          style: { maxHeight: 300 },
        },
      }}

      renderInput={(params) => <TextField 
        {...params} 
        label={label}
        size="small"
        slotProps={{
        input: {
          ...params.InputProps,
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: (
            <>
              {loading ? <CircularProgress color="inherit" size={18} /> : null}
              {params.InputProps.endAdornment}
            </>
          ),
        }
      }}
      />}
    />
  );
}