import { useQuery } from '@tanstack/react-query';
import { getCollections, getCollectionById } from '@/api/collection';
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

/**
 * useCollectionById
 * Fetch a single collection by id.
 */
export const useCollectionById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [
      collectionsQueries.collectionById?.(id as string)?.Key ?? 'collections',
      id,
    ],
    queryFn: () => getCollectionById(id as string),
    enabled: enabled && !!id,
  });
};

export default useCollections;
