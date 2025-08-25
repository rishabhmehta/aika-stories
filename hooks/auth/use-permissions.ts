import { useQuery } from '@tanstack/react-query';
import type { LoginResponse } from '@/interfaces/auth';
import { LocalStorageService } from '@/services/local-storage-service';

export const PERMISSION_STORAGE_KEY = 'user_permissions';

export const usePermissions = () => {
  return useQuery<LoginResponse | undefined, Error>({
    queryKey: ['permissions'],
    queryFn: async () => {
      const data = LocalStorageService.get<LoginResponse>(
        PERMISSION_STORAGE_KEY,
      );
      return data ?? undefined;
    },
  });
};

export default usePermissions;
