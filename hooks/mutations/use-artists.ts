'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { createArtist, updateArtist, deleteArtistSoft } from '@/api/artists';
import { artistQueries } from '@/api/artists/artist';
import { ArtistCreateRequest } from '@/interfaces/artist';

export function useCreateArtist(
  options?: UseMutationOptions<unknown, Error, ArtistCreateRequest, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (payload: ArtistCreateRequest) => createArtist(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: artistQueries.artist.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateArtist(
  id: string,
  options?: UseMutationOptions<unknown, Error, { title: string }, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (payload: { title: string }) => updateArtist(id, payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: artistQueries.artist.Key });
      qc.invalidateQueries({ queryKey: artistQueries.artistById(id).Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteArtist(
  options?: UseMutationOptions<unknown, Error, string, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (id: string) => deleteArtistSoft(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: artistQueries.artist.Key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
