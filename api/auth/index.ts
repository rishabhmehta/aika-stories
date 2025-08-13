import { axiosInstance } from '@/services/api/api-service';
import { authQueries } from '../react-query/auth';
import type { LoginResponse, LoginUser } from '@/interfaces/auth';
import { LocalStorageService } from '@/services/local-storage-service';

export const login = async (body: LoginUser): Promise<LoginResponse> => {
  const { data } = await axiosInstance.post(authQueries.login.endpoint, body);
  return data;
};

export const logout = async (): Promise<void> => {
  try {
    await axiosInstance.post(authQueries.logout.endpoint);
  } catch (error) {
    console.error('Logout API error:', error);
  } finally {
    LocalStorageService.clear();
    window.location.href = '/login';
  }
};
