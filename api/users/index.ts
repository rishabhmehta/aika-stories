import { axiosInstance } from '@/services/api/api-service';
import { userQueries } from '../react-query/users';
import {
  AdminUser,
  AppUser,
  CreateAdminUserRequest,
  GetAdminUsersResponse,
  GetAppUsersResponse,
  GetConversationsResponse,
  GetUserChatHistoryResponse,
  UpdateAdminUserRequest,
  UserStatus,
} from '@/interfaces/users';
import { ApiResponse } from '@/interfaces/common';
import type { Cursor } from '@/interfaces/common';

type FilterValue = string | number | boolean;

interface UserParams {
  status?: FilterValue;
  planType?: FilterValue;
  cursor?: Cursor | null;
  sortedBy?: string;
  sortedOrder?: string;
  direction?: FilterValue;
  search?: FilterValue;
  page?: number;
}

function buildDashboardQuery(params: UserParams): string {
  const queryParams: string[] = [];

  // Add status filter if provided and not 'all'
  if (
    params.status &&
    String(params.status).toLowerCase() !== 'all' &&
    params.status !== ''
  ) {
    queryParams.push(`status=${params.status}`);
  }

  if (params.direction) {
    queryParams.push(`direction=${params.direction}`);
  }

  // Add subscription filter if provided and not 'all'
  if (
    params.planType &&
    String(params.planType).toLowerCase() !== 'all' &&
    params.planType !== ''
  ) {
    queryParams.push(`planType=${params.planType}`);
  }

  // Add search filter if provided
  if (params.search) {
    queryParams.push(`search=${params.search}`);
  }

  // Add cursor pagination if provided
  if (params.cursor) {
    queryParams.push(`lastCreatedAt=${params.cursor.lastCreatedAt}`);
    queryParams.push(`lastId=${params.cursor.lastId}`);
  }

  // Add page parameter if provided
  if (params.page) {
    queryParams.push(`page=${params.page}`);
  }

  if (params.sortedBy) {
    queryParams.push(`sortedBy=${params.sortedBy}`);
  } else {
    queryParams.push(`sortedBy=createdAt`);
  }
  if (params.sortedOrder) {
    queryParams.push(`sortedOrder=${params.sortedOrder}`);
  } else {
    queryParams.push(`sortedOrder=desc`);
  }

  const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';

  return query;
}

export const getUsers = async (
  params: UserParams,
): Promise<ApiResponse<GetAppUsersResponse>> => {
  const response = await axiosInstance.get(
    userQueries.user.endpoint + buildDashboardQuery(params),
  );
  return response.data;
};

export const getUserById = async (
  id: string,
): Promise<ApiResponse<AppUser>> => {
  const response = await axiosInstance.get(
    userQueries.user.endpoint + `/${id}`,
  );
  return response.data;
};

export const getConversations = async (
  id: string,
): Promise<ApiResponse<GetConversationsResponse>> => {
  const response = await axiosInstance.get(
    userQueries.userChatHistory.endpoint + `/${id}`,
  );
  return response.data;
};

export const getUserChatHistory = async (
  id: string,
): Promise<ApiResponse<GetUserChatHistoryResponse>> => {
  const response = await axiosInstance.get(
    userQueries.userChatHistory.endpoint + `/${id}` + '/messages',
  );
  return response.data;
};

export const getAdminUsers = async (
  params: UserParams,
): Promise<ApiResponse<GetAdminUsersResponse>> => {
  const response = await axiosInstance.get(
    userQueries.admin.endpoint + buildDashboardQuery(params),
  );
  return response.data;
};

export const getAdminUserById = async (
  id: string,
): Promise<ApiResponse<AdminUser>> => {
  const response = await axiosInstance.get(
    userQueries.admin.endpoint + `/${id}`,
  );
  return response.data;
};

export const createAdminUser = async (
  data: CreateAdminUserRequest,
): Promise<ApiResponse<AdminUser>> => {
  const response = await axiosInstance.post(userQueries.admin.endpoint, data);
  return response.data;
};

export const updateAdminUser = async (
  id: string,
  data: UpdateAdminUserRequest,
): Promise<ApiResponse<AdminUser>> => {
  const response = await axiosInstance.patch(
    userQueries.admin.endpoint + `/${id}`,
    data,
  );
  return response.data;
};

export const deleteAdminUser = async (
  id: string,
): Promise<ApiResponse<void>> => {
  const response = await axiosInstance.delete(
    userQueries.admin.endpoint + `/${id}`,
  );
  return response.data;
};

export const updateUserStatus = async (
  id: string,
  data: UserStatus,
): Promise<ApiResponse<AppUser>> => {
  const response = await axiosInstance.patch(
    `${userQueries.user.endpoint}/${id}`,
    data,
  );
  return response.data;
};

export const downloadAllUsers = async (): Promise<
  ApiResponse<GetAppUsersResponse>
> => {
  const response = await axiosInstance.get(
    userQueries.user.endpoint + '?limit=-1',
  );
  return response.data;
};

export const downloadAllAdminUsers = async (): Promise<
  ApiResponse<GetAdminUsersResponse>
> => {
  const response = await axiosInstance.get(
    userQueries.admin.endpoint + '?limit=-1',
  );
  return response.data;
};
