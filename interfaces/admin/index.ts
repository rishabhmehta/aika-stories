export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface Admin {
  _id: string;
  userType: string;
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

export interface AdminFetchedResponse {
  records: Admin[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}
