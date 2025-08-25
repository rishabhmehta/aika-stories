import { axiosInstance } from '@/services/api/api-service';
import {
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  LogoutResponse,
  ProfileResponse,
} from '@/interfaces/auth';
import { authQueries } from './auth';

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    authQueries.login.endpoint,
    data,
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

export const logout = async (
  payload: LogoutRequest,
): Promise<LogoutResponse> => {
  const response = await axiosInstance.post(
    authQueries.logout.endpoint,
    payload,
  );
  return response.data;
};
