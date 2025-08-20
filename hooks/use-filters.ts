import { useState, useCallback } from 'react';

type FilterValue = string | number | boolean;
export type FiltersState = Record<string, FilterValue>;

interface UseFiltersOptions {
  initialFilters?: FiltersState;
  onChange?: (filters: FiltersState) => void;
}

export function useFilters({
  initialFilters = {},
  onChange,
}: UseFiltersOptions = {}) {
  const [filters, setFilters] = useState<FiltersState>(initialFilters);

  const updateFilter = useCallback(
    (key: string, value: FilterValue) => {
      setFilters((prevFilters) => {
        const newFilters = { ...prevFilters, [key]: value };
        onChange?.(newFilters);
        return newFilters;
      });
    },
    [onChange],
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
    onChange?.(initialFilters);
  }, [initialFilters, onChange]);

  return {
    filters,
    updateFilter,
    resetFilters,
  };
}
