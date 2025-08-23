import { useState, useCallback } from 'react';

// Base value types allowed in filters
type FilterValue = string | number | boolean;

// Non-generic type kept for API params and backward compatibility
export type FiltersState = Record<string, FilterValue>;

// Options accept a typed initialFilters and onChange callback
interface UseFiltersOptions<T extends Record<string, FilterValue>> {
  initialFilters?: T;
  onChange?: (filters: T) => void;
}

// Overloaded update function type: strong typed and a wide fallback for compatibility
type UpdateFilterFn<T extends Record<string, FilterValue>> = {
  <K extends keyof T>(key: K, value: T[K]): void;
  (key: string, value: FilterValue): void;
};

// Generic hook with default shape when no initialFilters are provided
export function useFilters<
  T extends Record<string, FilterValue> = FiltersState,
>({ initialFilters = {} as T, onChange }: UseFiltersOptions<T> = {}) {
  const [filters, setFilters] = useState<T>(initialFilters);

  const updateFilter = useCallback(
    ((key: string, value: FilterValue) => {
      setFilters((prevFilters) => {
        const newFilters = {
          ...(prevFilters as Record<string, FilterValue>),
          [key]: value,
        } as T;
        onChange?.(newFilters);
        return newFilters;
      });
    }) as UpdateFilterFn<T>,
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
  } as const;
}
