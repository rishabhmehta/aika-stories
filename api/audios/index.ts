import { axiosInstance } from '@/services/api/api-service';
import {
  AudioData,
  AudioFetchResponse,
  AudioSoftDeleteResponse,
  CreateAudioRequest,
} from '@/interfaces/audios';
import { ApiResponse } from '@/interfaces';
import { FiltersState } from '@/hooks/use-filters';

export const createAudio = async (
  audioData: CreateAudioRequest,
): Promise<ApiResponse<AudioData>> => {
  const response = await axiosInstance.post<ApiResponse<AudioData>>(
    '/audios',
    audioData,
  );
  return response.data;
};

export const updateAudio = async (
  audioId: string,
  audioData: Partial<CreateAudioRequest>,
): Promise<ApiResponse<AudioData>> => {
  const response = await axiosInstance.patch<ApiResponse<AudioData>>(
    `/audios/${audioId}`,
    audioData,
  );
  return response.data;
};

export const fetchAudios = async (
  page: number,
  limit: number,
  filters: FiltersState,
): Promise<ApiResponse<AudioFetchResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AudioFetchResponse>>(
    `/audios`,
    { params: { ...filters, page, limit } },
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
  >(`/audios/soft/${audioId}`);
  return response.data;
};
