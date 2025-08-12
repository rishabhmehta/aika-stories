import { Cursor } from '../common';

export interface Category {
  _id: string;
  name: string;
  image: string;
  status: number;
  isDefault: number;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
  slug: string;
  __v: number;
}

export interface CategoriesResponse {
  categories: Category[];
  nextCursor: Cursor | null;
}

export interface CategoryBody {
  name: string;
  image: string;
}

export type AddCategoryRequest = Pick<Category, 'name' | 'image'>;

export interface AddCategoryResponse {
  code: number;
  message: string;
  data: Category;
}
