import { axiosInstance } from '@/services/api/api-service';
import {
  ApiResponse,
  AudioData,
  AudioFetchResponse,
  AudioSoftDeleteResponse,
} from '@/interfaces/audios';

export const createAudio = async (
  audioData: Omit<AudioData, '_id' | 'createdAt' | 'updatedAt'>,
): Promise<ApiResponse<AudioData>> => {
  const response = await axiosInstance.post<ApiResponse<AudioData>>(
    '/audios',
    audioData,
  );
  return response.data;
};

export const updateAudio = async (
  audioId: string,
  audioData: Partial<Omit<AudioData, '_id' | 'createdAt' | 'updatedAt'>>,
): Promise<ApiResponse<AudioData>> => {
  const response = await axiosInstance.put<ApiResponse<AudioData>>(
    `/audios/${audioId}`,
    audioData,
  );
  return response.data;
};

export const fetchAudios = async (
  page: number,
  limit: number,
): Promise<ApiResponse<AudioFetchResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AudioFetchResponse>>(
    `/audios?page=${page}&limit=${limit}`,
  );
  return response.data;
};

export const fetchAudioById = async (
  audioId: string,
): Promise<ApiResponse<AudioData>> => {
  const response = await axiosInstance.get<ApiResponse<AudioData>>(
    `/audios/${audioId}`,
  );
  return response.data;
};

export const softDeleteAudio = async (
  audioId: string,
): Promise<ApiResponse<AudioSoftDeleteResponse>> => {
  const response = await axiosInstance.delete<
    ApiResponse<AudioSoftDeleteResponse>
  >(`/audios/${audioId}`);
  return response.data;
};
