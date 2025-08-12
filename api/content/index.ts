import { axiosInstance } from '@/services/api/api-service';
import type { ApiResponse } from '@/interfaces/common';
import {
  AddArtistRequest,
  AddArtistResponse,
  AddNewAudiobookRequest,
  AddNewAudiobookResponse,
  ArtistResponse,
  Content,
  ContentsData,
  ContentsParams,
} from '@/interfaces/content';
import { contentQueries } from '../react-query/content';
import {
  AddPlaylistRequest,
  AddPlaylistResponse,
  PlaylistResponse,
} from '@/interfaces/playlist';
import {
  AddCategoryRequest,
  AddCategoryResponse,
  CategoriesResponse,
} from '@/interfaces/categories';
import {
  AddLanguageRequest,
  AddLanguageResponse,
  LanguagesResponse,
} from '@/interfaces/languages';

function buildContentsQuery(params: ContentsParams): string {
  const { category, search, status, subscription } = params;
  const queryParams = new URLSearchParams();
  if (category && category !== 'all') {
    queryParams.append('category_id', category);
  }
  if (search && search !== '') {
    queryParams.append('search', search);
  }
  if (status && status !== 'all') {
    queryParams.append('status', status);
  }
  if (subscription && subscription !== 'all') {
    queryParams.append('premium', subscription);
  }
  if (params.lastCreatedAt) {
    queryParams.append('lastCreatedAt', params.lastCreatedAt);
  }
  if (params.lastId) {
    queryParams.append('lastId', params.lastId);
  }

  const queryString = queryParams.toString();
  if (queryString) {
    return `?${queryString}`;
  }
  return '';
}

export const getContentsData = async ({
  params,
}: {
  params: ContentsParams;
}): Promise<ApiResponse<ContentsData>> => {
  const { data } = await axiosInstance.get(
    `${contentQueries.content.endpoint}${buildContentsQuery(params)}`,
  );
  return data;
};

export const getContentById = async (
  id: string | undefined,
): Promise<ApiResponse<Content>> => {
  if (!id) {
    throw new Error('Content ID is required');
  }
  const { data } = await axiosInstance.get(
    `${contentQueries.content.endpoint}/${id}`,
  );
  return data;
};

export const updateContent = async (
  id: string,
  payload: Partial<AddNewAudiobookRequest>,
): Promise<ApiResponse<AddNewAudiobookResponse>> => {
  const { data } = await axiosInstance.patch(
    `${contentQueries.content.endpoint}/${id}`,
    payload,
  );
  return data;
};

export const deleteContent = async (id: string): Promise<ApiResponse<null>> => {
  const { data } = await axiosInstance.delete(
    `${contentQueries.content.endpoint}/${id}`,
  );
  return data;
};

export const getPlaylists = async (): Promise<
  ApiResponse<PlaylistResponse>
> => {
  const { data } = await axiosInstance.get(contentQueries.playlist.endpoint);
  return data;
};

export const addNewPlaylist = async (
  params: AddPlaylistRequest,
): Promise<ApiResponse<AddPlaylistResponse>> => {
  const { data } = await axiosInstance.post(
    contentQueries.playlist.endpoint,
    params,
  );
  return data;
};

export const getArtists = async (): Promise<ApiResponse<ArtistResponse>> => {
  const { data } = await axiosInstance.get(contentQueries.artist.endpoint);
  return data;
};

export const addNewArtist = async (
  params: AddArtistRequest,
): Promise<ApiResponse<AddArtistResponse>> => {
  const { data } = await axiosInstance.post(
    contentQueries.artist.endpoint,
    params,
  );
  return data;
};

export const getCategories = async (): Promise<
  ApiResponse<CategoriesResponse>
> => {
  const { data } = await axiosInstance.get(contentQueries.category.endpoint);
  return data;
};

export const addNewCategory = async (
  params: AddCategoryRequest,
): Promise<ApiResponse<AddCategoryResponse>> => {
  const { data } = await axiosInstance.post(
    contentQueries.category.endpoint,
    params,
  );
  return data;
};

export const getLanguages = async (): Promise<
  ApiResponse<LanguagesResponse>
> => {
  const { data } = await axiosInstance.get(contentQueries.language.endpoint);
  return data;
};

export const addNewLanguage = async (
  params: AddLanguageRequest,
): Promise<ApiResponse<AddLanguageResponse>> => {
  const { data } = await axiosInstance.post(
    contentQueries.language.endpoint,
    params,
  );
  return data;
};

export const addNewAudiobook = async (
  params: AddNewAudiobookRequest,
): Promise<ApiResponse<AddNewAudiobookResponse>> => {
  const { data } = await axiosInstance.post(
    contentQueries.content.endpoint,
    params,
  );
  return data;
};
