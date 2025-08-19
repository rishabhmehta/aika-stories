export interface LoginResponse {
  statusCode: number;
  message: string;
  data: LoginData;
  timestamp: string;
}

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

export interface ProfileResponse {
  statusCode: number;
  message: string;
  data: ProfileData;
  timestamp: string;
}

export interface ProfileData {
  id: string;
  type: number;
  email: string;
  createdAt: string;
}
