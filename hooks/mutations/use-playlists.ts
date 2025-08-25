'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  postPlaylist,
  updatePlaylistById,
  deletePlaylist,
} from '@/api/playlists';
import { playlistQueries } from '@/api/playlists/playlists';
import type { PostPlaylistRequest } from '@/interfaces/playlist';

export function useCreatePlaylist(
  options?: UseMutationOptions<unknown, Error, PostPlaylistRequest, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [playlistQueries.playlists.key],
    mutationFn: (payload: PostPlaylistRequest) => postPlaylist(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: playlistQueries.playlists.key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdatePlaylist(
  id: string | number,
  options?: UseMutationOptions<
    unknown,
    Error,
    Partial<PostPlaylistRequest>,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (payload: Partial<PostPlaylistRequest>) =>
      updatePlaylistById(id, payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: playlistQueries.playlists.key });
      qc.invalidateQueries({ queryKey: playlistQueries.playlistById(id).key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeletePlaylist(
  options?: UseMutationOptions<unknown, Error, string | number, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: (id: string | number) => deletePlaylist(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({ queryKey: playlistQueries.playlists.key });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
