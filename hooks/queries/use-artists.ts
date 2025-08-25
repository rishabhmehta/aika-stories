import { useQuery } from '@tanstack/react-query';
import { fetchArtists } from '@/api/artists';
import { artistQueries } from '@/api/artists/artist';

/**
 * useArtists
 * Reusable React Query hook to fetch paginated artists.
 */
export const useArtists = (
  page: number = 1,
  limit: number = 100,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: [...artistQueries.artist.Key, page, limit],
    queryFn: () => fetchArtists(page, limit),
    enabled,
  });
};

export default useArtists;
