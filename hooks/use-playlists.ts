import { useQuery } from '@tanstack/react-query';
import { getPlaylists } from '@/api/playlists';
import { playlistQueries } from '@/api/playlists/playlists';

/**
 * usePlaylists
 * Reusable React Query hook to fetch paginated playlists.
 * Returns the same shape as the API call so consumers using `.data.records` continue to work.
 */
export const usePlaylists = (
  page: number = 1,
  limit: number = 100,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: [playlistQueries.playlists.key, page, limit],
    queryFn: () => getPlaylists({ page, limit }),
    enabled,
  });
};

export default usePlaylists;
