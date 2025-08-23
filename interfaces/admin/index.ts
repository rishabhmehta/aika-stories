import { PaginationResponse } from '..';

export const USER_TYPE = {
  CONTENT_MANAGER: 'CONTENT_MANAGER',
  ADMIN: 'ADMIN',
} as const;

export type UserType = (typeof USER_TYPE)[keyof typeof USER_TYPE];

export interface Admin {
  _id: string;
  userType: UserType;
  name: string;
  email: string;
  phone: string;
  password: string;
  status: boolean;
  isDeleted: boolean;
  deletedAt: string | null;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  updatedBy?: string;
}

export interface AdminCreatedResponse {
  data: Admin;
}

export interface AdminDeletedResponse {
  data: boolean;
}

export interface AdminUpdatedResponse {
  data: Admin;
}

export type AdminFetchedResponse = PaginationResponse<Admin>;
