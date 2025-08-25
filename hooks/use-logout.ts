'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { logout } from '@/api/auth';
import { authQueries } from '@/api/auth/auth';
import { LocalStorageService } from '@/services/local-storage-service';
import { useAuth } from '@/contexts/auth-context';

/**
 * useLogout
 * - Calls logout API with device id
 * - Clears auth state and navigates to /login on success
 */
export function useLogout() {
  const router = useRouter();
  const { onLogout } = useAuth();

  return useMutation({
    mutationKey: [authQueries.logout.Key],
    mutationFn: () =>
      logout({ device: LocalStorageService.get('device') || '' }),
    onSuccess: () => {
      onLogout();
      router.replace('/login');
    },
  });
}
