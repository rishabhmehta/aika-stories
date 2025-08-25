import { useQuery } from '@tanstack/react-query';
import { getCollectionById } from '@/api/collection';

export const useCollectionById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['collections', id],
    queryFn: () => getCollectionById(id as string),
    enabled: enabled && !!id,
  });
};

export default useCollectionById;
