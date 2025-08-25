'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  createCollection,
  deleteCollection,
  updateCollection,
} from '@/api/collection';
import { collectionsQueries } from '@/api/collection/collections';
import type { CreateCollectionPayload } from '@/interfaces/collections';

export function useCreateCollection(
  options?: UseMutationOptions<
    unknown,
    Error,
    CreateCollectionPayload,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [collectionsQueries.collections.Key],
    mutationFn: (payload: CreateCollectionPayload) => createCollection(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: collectionsQueries.collections.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateCollection(
  id: string,
  options?: UseMutationOptions<
    unknown,
    Error,
    Partial<CreateCollectionPayload>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (data: Partial<CreateCollectionPayload>) =>
      updateCollection(id, data),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: collectionsQueries.collections.Key });
      qc.invalidateQueries({
        queryKey: collectionsQueries.collectionById(id).Key,
      });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteCollection(
  id: string,
  options?: UseMutationOptions<unknown, Error, void, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: () => deleteCollection(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: collectionsQueries.collections.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
