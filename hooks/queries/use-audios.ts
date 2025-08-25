import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchAudios, fetchAudioById } from '@/api/audios';
import { audioQueries } from '@/api/audios/audios';
import type { FilterValue } from '../../app/(auth)/content/_components/content-filters';

// Keep existing names to avoid refactors across the app
export type FiltersState = Record<string, FilterValue>;

export const useContentData = (
  selectedFilters: FiltersState,
  enabled: boolean = true,
) => {
  return useInfiniteQuery({
    queryKey: [...audioQueries.audio.Key, selectedFilters],
    queryFn: async ({ pageParam }) => {
      const response = await fetchAudios(
        pageParam.page,
        pageParam.limit,
        selectedFilters,
      );
      return response.data;
    },
    initialPageParam: { page: 1, limit: 10 },
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.lastPage) {
        return { page: lastPage.page + 1, limit: 10 };
      }
    },
    getPreviousPageParam: () => undefined,
    enabled,
  });
};

export const useContentById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [audioQueries.audioById(id as string).Key, id],
    queryFn: () => fetchAudioById(id as string),
    enabled: enabled && !!id,
    refetchOnWindowFocus: false,
  });
};

export default useContentData;
