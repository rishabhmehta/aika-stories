import { axiosInstance } from '@/services/api/api-service';
import type { Collection, CollectionType } from '@/interfaces/collections';
import { collectionsQueries } from '../react-query/collections';

export interface CollectionParam {
  search: string;
  type: CollectionType;
  premium: number;
  page: number;
}

export const getCollections = async (params?: Partial<CollectionParam>) => {
  const { data } = await axiosInstance.get(
    collectionsQueries.collection.endpoint,
    {
      params,
    },
  );
  return data;
};

export const deleteCollection = async (id: string) => {
  const { data } = await axiosInstance.delete(
    `${collectionsQueries.collection.endpoint}/${id}`,
  );
  return data;
};

export const createCollection = async (params?: Partial<Collection>) => {
  const { data } = await axiosInstance.post(
    collectionsQueries.collection.endpoint,
    params,
  );
  return data;
};

export const getCollectionById = async (id: string) => {
  const { data } = await axiosInstance.get(
    `${collectionsQueries.collection.endpoint}/${id}`,
  );
  return data;
};

export const updateCollection = async (
  id: string,
  params?: Partial<Collection>,
) => {
  const { data } = await axiosInstance.patch(
    `${collectionsQueries.collection.endpoint}/${id}`,
    params,
  );
  return data;
};
