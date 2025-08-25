import { useQuery } from '@tanstack/react-query';
import { fetchLanguages } from '@/api/languages';
import { languageQueries } from '@/api/languages/languages';

/**
 * useLanguages
 * Reusable React Query hook to fetch languages list (paginated on API side).
 */
export const useLanguages = (enabled: boolean = true) => {
  return useQuery({
    queryKey: [...languageQueries.language.Key],
    queryFn: () => fetchLanguages(),
    enabled,
  });
};

export default useLanguages;
