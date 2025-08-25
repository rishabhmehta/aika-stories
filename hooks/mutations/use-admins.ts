'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { createAdmin, updateAdmin, deleteAdmin } from '@/api/admin';
import type {
  AdminCreateRequest,
  AdminUpdateRequest,
} from '@/interfaces/admin';
import { adminQueries } from '@/api/admin/admin';

export function useCreateAdmin(
  options?: UseMutationOptions<unknown, Error, AdminCreateRequest, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (data: AdminCreateRequest) => createAdmin(data),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: adminQueries.admin.key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateAdmin(
  id: string,
  options?: UseMutationOptions<unknown, Error, AdminUpdateRequest, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (data: AdminUpdateRequest) => updateAdmin(id, data),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: adminQueries.admin.key });
      qc.invalidateQueries({ queryKey: adminQueries.adminById(id).key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteAdmin(
  options?: UseMutationOptions<unknown, Error, string, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (id: string) => deleteAdmin(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: adminQueries.admin.key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
