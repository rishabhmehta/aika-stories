import { axiosInstance } from '@/services/api/api-service';
import type {
  Collection,
  CreateCollectionPayload,
} from '@/interfaces/collections';
import { collectionsQueries } from '../react-query/collections';
import { ApiResponse, PaginationResponse } from '@/interfaces';

export interface CollectionParam {
  search: string;
  type: boolean;
  premium: number;
  page: number;
}

export const getCollections = async (
  params?: Partial<CollectionParam>,
): Promise<ApiResponse<PaginationResponse<Collection>>> => {
  const { data } = await axiosInstance.get(
    collectionsQueries.collections.endpoint,
    {
      params,
    },
  );
  return data;
};

export const deleteCollection = async (id: string) => {
  const { data } = await axiosInstance.delete(
    `${collectionsQueries.collections.endpoint}/soft/${id}`,
  );
  return data;
};

export const createCollection = async (params: CreateCollectionPayload) => {
  const { data } = await axiosInstance.post(
    collectionsQueries.collections.endpoint,
    params,
  );
  return data;
};

export const getCollectionById = async (
  id: string,
): Promise<ApiResponse<Collection>> => {
  const { data } = await axiosInstance.get(
    `${collectionsQueries.collections.endpoint}/${id}`,
  );
  return data;
};

export const updateCollection = async (
  id: string,
  params?: Partial<CreateCollectionPayload>,
) => {
  const { data } = await axiosInstance.patch(
    `${collectionsQueries.collections.endpoint}/${id}`,
    params,
  );
  return data;
};
