import { useQuery } from '@tanstack/react-query';
import { getPlaylists } from '@/api/playlists';
import { playlistQueries } from '@/api/playlists/playlists';

type Filters = Record<string, unknown>;

export const usePlaylists = (filters: Filters, enabled: boolean = true) => {
  return useQuery({
    queryKey: [playlistQueries.playlists.key, filters],
    queryFn: () => getPlaylists(filters),
    enabled,
  });
};

export default usePlaylists;
