import { axiosInstance } from '@/services/api/api-service';
import {
  ArtistCreateResponse,
  ArtistResponse,
  ArtistUpdateResponse,
  ArtistsFetchResponse,
} from '@/interfaces/artist';

export const createArtist = async (artist: {
  title: string;
}): Promise<ArtistCreateResponse> => {
  const response = await axiosInstance.post<ArtistCreateResponse>(
    '/artists',
    artist,
  );
  return response.data;
};

export const updateArtist = async (
  id: string,
  artist: { title: string },
): Promise<ArtistUpdateResponse> => {
  const response = await axiosInstance.put<ArtistUpdateResponse>(
    `/artists/${id}`,
    artist,
  );
  return response.data;
};

export const fetchArtists = async (
  page: number = 1,
  limit: number = 10,
): Promise<ArtistsFetchResponse> => {
  const response = await axiosInstance.get<ArtistsFetchResponse>(
    `/artists?page=${page}&limit=${limit}`,
  );
  return response.data;
};

export const deleteArtistHard = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.delete<ArtistResponse>(
    `/artists/hard/${id}`,
  );
  return response.data;
};

export const deleteArtistSoft = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.delete<ArtistResponse>(
    `/artists/soft/${id}`,
  );
  return response.data;
};

export const fetchArtistById = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.get<ArtistResponse>(`/artists/${id}`);
  return response.data;
};
