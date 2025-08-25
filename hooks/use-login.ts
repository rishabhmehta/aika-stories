'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { authQueries } from '@/api/auth/auth';
import { login } from '@/api/auth';
import type { LoginRequest } from '@/interfaces/auth';
import { useAuth } from '@/contexts/auth-context';
import { toast } from '@/components/ui/toast';

/**
 * useLogin
 * - Wraps the login API call using React Query
 * - On success, updates auth context, shows toast and navigates home
 * - On error, shows toast
 */
export function useLogin() {
  const router = useRouter();
  const { onLogin } = useAuth();

  return useMutation({
    mutationKey: [authQueries.login.Key],
    mutationFn: (data: LoginRequest) => login(data),
    onSuccess(data) {
      onLogin(data);
      toast.success('Login successful');
      router.replace('/');
    },
    onError() {
      toast.failed('Login failed');
    },
  });
}
