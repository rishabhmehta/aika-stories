import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import { LocalStorageService } from '@/services/local-storage-service';
import ApiErrorHandler from './error-handler';
import { toast } from '@/components/ui/toast';

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const accessToken = LocalStorageService.get('token');

    if (accessToken && config.headers) {
      config.headers.Authorization = 'Bearer ' + accessToken;
    }

    return config;
  },
  (error: Error): Promise<Error> => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error: AxiosError): Promise<never> => {
    const status = error.response?.status;

    // Special handling for authentication
    if (typeof window !== 'undefined' && window.location.pathname === '/login')
      return Promise.reject(error);

    if (status === 401) {
      if (typeof window !== 'undefined') {
        LocalStorageService.clear();
        window.location.href = '/login';
        // toast.failed(
        //   'Session Expired',
        //   'Your session has expired. Please login again.',
        // );
      }
      return Promise.reject(error);
    }

    // Handle all other errors using the error handler
    const errorResponse = ApiErrorHandler.handle(error);

    // Display toast notification with the error message
    if (typeof window !== 'undefined') {
      toast.failed(errorResponse.message);
    }

    // Return a rejected promise with the structured error object
    // This allows consumers to handle errors gracefully while still
    // maintaining the error flow with Promise.reject
    return Promise.reject(errorResponse);
  },
);
