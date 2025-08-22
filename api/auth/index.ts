import { axiosInstance } from '@/services/api/api-service';
import { LoginResponse, ProfileResponse } from '@/interfaces/auth';
import { authQueries } from './auth';

export const login = async (
  email: string,
  password: string,
  device: string,
  deviceType: string,
): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    authQueries.login.endpoint,
    {
      email,
      password,
      device,
      deviceType,
      deviceModel: 'deviceModel',
      osVersion: 'osVersion',
      appVersion: 'appVersion',
    },
  );
  return response.data;
};

export const fetchProfile = async (
  userId: string,
): Promise<ProfileResponse> => {
  const response = await axiosInstance.get<ProfileResponse>(
    authQueries.getProfileById(userId).endpoint,
  );
  return response.data;
};
