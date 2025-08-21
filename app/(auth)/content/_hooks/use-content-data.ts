import { fetchAudios } from '@/api/audios';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { FilterValue } from '../_components/content-filters';
import { audioQueries } from '@/api/react-query/audios';

type FiltersState = Record<string, FilterValue>;

export const useContentData = (
  selectedFilters: FiltersState,
  enabled: boolean = true,
) => {
  return useInfiniteQuery({
    queryKey: [audioQueries.audio.Key, selectedFilters],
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
