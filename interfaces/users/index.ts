export interface GetAppUsersResponse {
  users: AppUser[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface UserStatus {
  status: string;
}

export interface AppUser {
  _id: string;
  name: string;
  email: string;
  status: string;
  planType?: string;
  joinedOn: string;
}

export interface GetAdminUsersResponse {
  subadmins: AdminUser[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  totalRecords?: number;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  joinedOn: Date;
  avatar?: string;
}

export interface GetUserChatHistoryResponse {
  messages: Message[];
}

export interface Message {
  _id: string;
  conversationId: string;
  role: string;
  content: string;
  createdAt: Date;
  __v: number;
}

export interface GetConversationsResponse {
  conversations: Conversation[];
}

export interface Conversation {
  _id: string;
  userId: string;
  title: string;
  createdAt: Date;
  __v: number;
}

export interface CreateAdminUserRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface UpdateAdminUserRequest {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  avatar?: string;
}

export interface CreateAppUserRequest {
  name: string;
  email: string;
  status: string;
  planType: string;
}

export interface UpdateAppUserRequest {
  name?: string;
  email?: string;
  status?: string;
  planType?: string;
}
