export interface Cursor {
  lastCreatedAt: string;
  lastId: string;
}

export interface EmptyResponse {
  code: number;
  message: string;
  data: null;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}
