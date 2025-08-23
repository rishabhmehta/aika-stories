import { axiosInstance } from '@/services/api/api-service';
import {
  AdminCreatedResponse,
  AdminDeletedResponse,
  AdminUpdatedResponse,
  AdminFetchedResponse,
  AdminUpdateRequest,
  AdminCreateRequest,
} from '@/interfaces/admin';
import { ApiResponse } from '@/interfaces';
import { adminQueries } from './admin';

export const createAdmin = async (
  adminData: AdminCreateRequest,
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
  adminData: AdminUpdateRequest,
): Promise<ApiResponse<AdminUpdatedResponse>> => {
  const response = await axiosInstance.patch<ApiResponse<AdminUpdatedResponse>>(
    adminQueries.adminById(adminId).endpoint,
    adminData,
  );
  return response.data;
};

export const fetchAdmins = async (params: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
}): Promise<ApiResponse<AdminFetchedResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AdminFetchedResponse>>(
    adminQueries.admin.endpoint,
    {
      params,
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
