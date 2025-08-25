import { useQuery } from '@tanstack/react-query';
import { getPlaylists, getPlaylistById } from '@/api/playlists';
import { playlistQueries } from '@/api/playlists/playlists';

/**
 * usePlaylists
 * Reusable React Query hook to fetch paginated playlists.
 * Returns the same shape as the API call so consumers using `.data.records` continue to work.
 */
export const usePlaylists = (
  params: Record<string, unknown> = {},
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: [...playlistQueries.playlists.key, params],
    queryFn: () => getPlaylists(params),
    enabled,
  });
};

export const usePlaylistById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [...playlistQueries.playlistById(id as string).key],
    queryFn: () => getPlaylistById(id as string),
    enabled: enabled && !!id,
  });
};

export default usePlaylists;
