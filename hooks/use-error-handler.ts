import { AxiosError } from 'axios';
import { toast } from '@/components/ui/toast';
import ApiErrorHandler from '@/services/api/error-handler';
import { LocalStorageService } from '@/services/local-storage-service';
import { useRouter } from 'next/navigation';

/**
 * Custom hook to handle errors in React Query mutations and queries
 */
export function useErrorHandler() {
  const router = useRouter();

  /**
   * Handles API errors for React Query
   * @param error - The error from React Query
   * @param options - Optional configuration
   */
  const handleError = (
    error: unknown,
    options?: {
      showToast?: boolean;
      redirectOnAuth?: boolean;
    },
  ) => {
    const { showToast = true, redirectOnAuth = true } = options || {};

    // If it's an Axios error, process it with our ApiErrorHandler
    if (error instanceof AxiosError) {
      // Handle authentication error specifically
      if (error.response?.status === 401 && redirectOnAuth) {
        if (window.location.pathname !== '/login') {
          LocalStorageService.clear();

          if (showToast) {
            toast.failed(
              'Session Expired',
              'Your session has expired. Please login again.',
            );
          }

          // Redirect to login
          router.push('/login');
          return;
        }
      }

      // Process the error using our ApiErrorHandler
      const errorResponse = ApiErrorHandler.handle(error);

      // Show toast notification if enabled
      if (showToast) {
        toast.failed(errorResponse.message);
      }

      // Return the structured error for component use
      return errorResponse;
    }

    // For non-Axios errors (e.g., network errors, other exceptions)
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred';

    if (showToast) {
      toast.failed(message);
    }

    return {
      isError: true,
      message,
    };
  };

  return { handleError };
}
