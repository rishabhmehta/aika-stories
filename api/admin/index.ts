import { axiosInstance } from '@/services/api/api-service';
import {
  Admin,
  AdminCreatedResponse,
  AdminDeletedResponse,
  AdminUpdatedResponse,
  AdminFetchedResponse,
} from '@/interfaces/admin';
import { ApiResponse } from '@/interfaces';
import { adminQueries } from './admin';

export const createAdmin = async (
  adminData: Omit<Admin, '_id' | 'createdAt' | 'updatedAt' | '__v'>,
): Promise<ApiResponse<AdminCreatedResponse>> => {
  const response = await axiosInstance.post<ApiResponse<AdminCreatedResponse>>(
    adminQueries.admin.endpoint,
    adminData,
  );
  return response.data;
};

export const deleteAdmin = async (
  adminId: string,
): Promise<ApiResponse<AdminDeletedResponse>> => {
  const response = await axiosInstance.delete<
    ApiResponse<AdminDeletedResponse>
  >(adminQueries.adminById(adminId).endpoint);
  return response.data;
};

export const updateAdmin = async (
  adminId: string,
  adminData: Partial<Omit<Admin, '_id' | 'createdAt' | 'updatedAt' | '__v'>>,
): Promise<ApiResponse<AdminUpdatedResponse>> => {
  const response = await axiosInstance.put<ApiResponse<AdminUpdatedResponse>>(
    adminQueries.adminById(adminId).endpoint,
    adminData,
  );
  return response.data;
};

export const fetchAdmins = async (
  page: number = 1,
  limit: number = 10,
): Promise<ApiResponse<AdminFetchedResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AdminFetchedResponse>>(
    adminQueries.admin.endpoint,
    {
      params: {
        page,
        limit,
      },
    },
  );
  return response.data;
};

export const fetchAdminById = async (
  adminId: string,
): Promise<ApiResponse<AdminFetchedResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AdminFetchedResponse>>(
    adminQueries.adminById(adminId).endpoint,
  );
  return response.data;
};
