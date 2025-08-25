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
