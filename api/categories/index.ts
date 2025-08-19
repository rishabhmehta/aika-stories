import { axiosInstance } from '@/services/api/api-service';
import {
  CreateCategoryResponse,
  UpdateCategoryResponse,
  DeleteCategoryResponse,
  FetchCategoryResponse,
  FetchCategoriesResponse,
  Category,
} from '@/interfaces/categories';

export const createCategory = async (
  categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<CreateCategoryResponse> => {
  const response = await axiosInstance.post<CreateCategoryResponse>(
    '/categories',
    categoryData,
  );
  return response.data;
};

export const updateCategory = async (
  id: string,
  categoryData: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>,
): Promise<UpdateCategoryResponse> => {
  const response = await axiosInstance.put<UpdateCategoryResponse>(
    `/categories/${id}`,
    categoryData,
  );
  return response.data;
};

export const deleteCategory = async (
  id: string,
): Promise<DeleteCategoryResponse> => {
  const response = await axiosInstance.delete<DeleteCategoryResponse>(
    `/categories/${id}`,
  );
  return response.data;
};

export const fetchCategory = async (
  id: string,
): Promise<FetchCategoryResponse> => {
  const response = await axiosInstance.get<FetchCategoryResponse>(
    `/categories/${id}`,
  );
  return response.data;
};

export const fetchCategories = async (
  page: number = 1,
  limit: number = 10,
): Promise<FetchCategoriesResponse> => {
  const response = await axiosInstance.get<FetchCategoriesResponse>(
    `/categories?page=${page}&limit=${limit}`,
  );
  return response.data;
};
