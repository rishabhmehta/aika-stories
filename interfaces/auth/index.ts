import { ApiResponse } from '..';

export type LoginResponse = ApiResponse<LoginData>;
export type LoginRequest = {
  email: string;
  password: string;
  device?: string;
  deviceType?: string;
  deviceModel?: string;
  osVersion?: string;
  appVersion?: string;
};

export type LogoutRequest = {
  device: string;
};

export type LogoutResponse = ApiResponse<unknown>;

export interface LoginData {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface User {
  id: string;
  type: number;
  name: string;
  email: string;
  password: string;
  status: boolean;
  isDeleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  v: number;
}

export type ProfileResponse = ApiResponse<ProfileData>;

export interface ProfileData {
  id: string;
  type: number;
  email: string;
  createdAt: string;
}
