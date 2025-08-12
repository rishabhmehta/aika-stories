import { getContentsData } from '@/api/content';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { FilterValue } from '../_components/content-filters';

type FiltersState = Record<string, FilterValue>;

export const useContentData = (selectedFilters: FiltersState) => {
  return useInfiniteQuery({
    queryKey: ['contents', selectedFilters],
    queryFn: async ({ pageParam }) => {
      const response = await getContentsData({
        params: {
          category: String(selectedFilters.category),
          subscription: String(selectedFilters.subscription),
          status: String(selectedFilters.status),
          search: String(selectedFilters.search),
          ...pageParam,
        },
      });
      return response.data;
    },
    initialPageParam: { lastId: '', lastCreatedAt: '' },
    getNextPageParam: (lastPage) => {
      const nextCursor = lastPage?.nextCursor;
      if (!nextCursor) return undefined;
      return nextCursor;
    },
    getPreviousPageParam: () => undefined,
  });
};
