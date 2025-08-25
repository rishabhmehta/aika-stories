'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  createLanguage,
  updateLanguage,
  deleteLanguage,
} from '@/api/languages';
import { languageQueries } from '@/api/languages/languages';
import type { LanguageRecord } from '@/interfaces/languages';

export function useCreateLanguage(
  options?: UseMutationOptions<
    unknown,
    Error,
    Omit<LanguageRecord, '_id'>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [languageQueries.language.Key],
    mutationFn: (payload: Omit<LanguageRecord, '_id'>) =>
      createLanguage(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: languageQueries.language.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateLanguage(
  id: string,
  options?: UseMutationOptions<
    unknown,
    Error,
    Partial<Omit<LanguageRecord, 'id'>>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (payload: Partial<Omit<LanguageRecord, 'id'>>) =>
      updateLanguage(id, payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: languageQueries.language.Key });
      qc.invalidateQueries({ queryKey: languageQueries.languageById(id).Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteLanguage(
  options?: UseMutationOptions<unknown, Error, string, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (id: string) => deleteLanguage(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: languageQueries.language.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
