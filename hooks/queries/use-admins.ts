import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchAdmins, fetchAdminById } from '@/api/admin';
import { adminQueries } from '@/api/admin/admin';

type Filters = Record<string, unknown>;

export const useAdminUsers = (filters: Filters, enabled: boolean = true) => {
  return useQuery({
    queryKey: [...adminQueries.admin.key, filters],
    queryFn: () => fetchAdmins(filters),
    placeholderData: keepPreviousData,
    enabled,
  });
};

export const useAdminById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [...adminQueries.adminById(id as string).key],
    queryFn: () => fetchAdminById(id as string),
    enabled: enabled && !!id,
  });
};

export default useAdminUsers;
