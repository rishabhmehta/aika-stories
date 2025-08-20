import { axiosInstance } from '@/services/api/api-service';
import {
  Admin,
  AdminCreatedResponse,
  AdminDeletedResponse,
  AdminUpdatedResponse,
  AdminFetchedResponse,
} from '@/interfaces/admin';
import { ApiResponse } from '@/interfaces';

export const createAdmin = async (
  adminData: Omit<Admin, '_id' | 'createdAt' | 'updatedAt' | '__v'>,
): Promise<ApiResponse<AdminCreatedResponse>> => {
  const response = await axiosInstance.post<ApiResponse<AdminCreatedResponse>>(
    '/admin',
    adminData,
  );
  return response.data;
};

export const deleteAdmin = async (
  adminId: string,
): Promise<ApiResponse<AdminDeletedResponse>> => {
  const response = await axiosInstance.delete<
    ApiResponse<AdminDeletedResponse>
  >(`/admin/${adminId}`);
  return response.data;
};

export const updateAdmin = async (
  adminId: string,
  adminData: Partial<Omit<Admin, '_id' | 'createdAt' | 'updatedAt' | '__v'>>,
): Promise<ApiResponse<AdminUpdatedResponse>> => {
  const response = await axiosInstance.put<ApiResponse<AdminUpdatedResponse>>(
    `/admin/${adminId}`,
    adminData,
  );
  return response.data;
};

export const fetchAdmins = async (
  page: number,
  limit: number,
): Promise<ApiResponse<AdminFetchedResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AdminFetchedResponse>>(
    `/admin?page=${page}&limit=${limit}`,
  );
  return response.data;
};

export const fetchAdminById = async (
  adminId: string,
): Promise<ApiResponse<AdminFetchedResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AdminFetchedResponse>>(
    `/admin/${adminId}`,
  );
  return response.data;
};
