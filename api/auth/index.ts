import { axiosInstance } from '@/services/api/api-service';
import { authQueries } from '../react-query/auth';
import type { LoginUser } from '@/interfaces/auth';
import { LocalStorageService } from '@/services/local-storage-service';
import { PERMISSION_STORAGE_KEY } from '@/contexts/permission-context';

export const login = async (body: LoginUser) => {
  const { data } = await axiosInstance.post(authQueries.login.endpoint, body);
  LocalStorageService.set(PERMISSION_STORAGE_KEY, data);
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
