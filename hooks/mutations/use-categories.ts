'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from '@/api/categories';
import { categoryQueries } from '@/api/categories/categories';
import type { Category } from '@/interfaces/categories';

export function useCreateCategory(
  options?: UseMutationOptions<
    unknown,
    Error,
    Omit<Category, 'id' | 'createdAt' | 'updatedAt'>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [categoryQueries.categories.Key],
    mutationFn: (payload: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) =>
      createCategory(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: categoryQueries.categories.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateCategory(
  id: string,
  options?: UseMutationOptions<
    unknown,
    Error,
    Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (
      payload: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>,
    ) => updateCategory(id, payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: categoryQueries.categories.Key });
      qc.invalidateQueries({ queryKey: categoryQueries.categoryById(id).Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteCategory(
  options?: UseMutationOptions<unknown, Error, string, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (id: string) => deleteCategory(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: categoryQueries.categories.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
