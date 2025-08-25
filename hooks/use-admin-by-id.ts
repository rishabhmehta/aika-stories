import { useQuery } from '@tanstack/react-query';
import { fetchAdminById } from '@/api/admin';

export const useAdminById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['admin-user', id],
    queryFn: () => fetchAdminById(id as string),
    enabled: enabled && !!id,
  });
};

export default useAdminById;
