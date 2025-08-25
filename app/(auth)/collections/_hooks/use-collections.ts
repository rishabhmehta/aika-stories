import { useQuery } from '@tanstack/react-query';
import { getCollections } from '@/api/collection';
import { collectionsQueries } from '@/api/collection/collections';

type Filters = Record<string, unknown>;

/**
 * useCollections
 * Route-scoped hook to fetch collections with filters/pagination.
 */
export const useCollections = (filters: Filters, enabled: boolean = true) => {
  return useQuery({
    queryKey: [collectionsQueries.collections.Key, filters],
    queryFn: () => getCollections(filters),
    enabled,
  });
};

export default useCollections;
