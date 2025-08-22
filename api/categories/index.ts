import { axiosInstance } from '@/services/api/api-service';
import {
  CreateCategoryResponse,
  UpdateCategoryResponse,
  DeleteCategoryResponse,
  FetchCategoryResponse,
  FetchCategoriesResponse,
  Category,
} from '@/interfaces/categories';
import { categoryQueries } from './categories';

export const createCategory = async (
  categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<CreateCategoryResponse> => {
  const response = await axiosInstance.post<CreateCategoryResponse>(
    categoryQueries.categories.endpoint,
    categoryData,
  );
  return response.data;
};

export const updateCategory = async (
  id: string,
  categoryData: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt'>>,
): Promise<UpdateCategoryResponse> => {
  const response = await axiosInstance.put<UpdateCategoryResponse>(
    categoryQueries.categoryById(id).endpoint,
    categoryData,
  );
  return response.data;
};

export const deleteCategory = async (
  id: string,
): Promise<DeleteCategoryResponse> => {
  const response = await axiosInstance.delete<DeleteCategoryResponse>(
    categoryQueries.deleteCategory(id, false).endpoint,
  );
  return response.data;
};

export const fetchCategory = async (
  id: string,
): Promise<FetchCategoryResponse> => {
  const response = await axiosInstance.get<FetchCategoryResponse>(
    categoryQueries.categoryById(id).endpoint,
  );
  return response.data;
};

export const fetchCategories = async (
  page: number = 1,
  limit: number = 10,
): Promise<FetchCategoriesResponse> => {
  const response = await axiosInstance.get<FetchCategoriesResponse>(
    categoryQueries.categories.endpoint,
    { params: { page, limit } },
  );
  return response.data;
};
