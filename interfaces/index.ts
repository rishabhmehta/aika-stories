export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginationResponse<T> extends Pagination {
  records: T[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  lastPage: number;
}
