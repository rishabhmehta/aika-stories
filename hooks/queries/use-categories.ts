import { fetchCategories } from '@/api/categories';
import { categoryQueries } from '@/api/categories/categories';
import { useQuery } from '@tanstack/react-query';

/**
 * useCategories
 * Reusable React Query hook to fetch paginated categories.
 * Returns the same shape as the API call (ApiResponse<PaginationResponse<Category>>)
 * so existing consumers using `.data.records` continue to work.
 */
export const useCategories = (
  page: number = 1,
  limit: number = 100,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: [...categoryQueries.categories.Key, page, limit],
    queryFn: () => fetchCategories(page, limit),
    enabled,
  });
};

export default useCategories;
