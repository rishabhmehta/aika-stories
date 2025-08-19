export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: boolean;
  isDefault: boolean;
  isDeleted?: boolean;
  deletedAt?: string | null;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
  file?: CategoryFile | null;
}

export interface CategoryFile {
  id: string;
  categoryId: string;
  fileType: string;
  actionType: string;
  originalName: string;
  fileName: string;
  url: string;
  addedBy?: string;
}

export interface CategoryListResponse {
  records: Category[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

export type CreateCategoryResponse = ApiResponse<Category>;
export type UpdateCategoryResponse = ApiResponse<Category>;
export type DeleteCategoryResponse = ApiResponse<{ message: string }>;
export type FetchCategoryResponse = ApiResponse<Category>;
export type FetchCategoriesResponse = ApiResponse<CategoryListResponse>;
