import { axiosInstance } from '@/services/api/api-service';
import {
  ArtistCreateRequest,
  ArtistCreateResponse,
  ArtistResponse,
  ArtistUpdateResponse,
  ArtistsFetchResponse,
} from '@/interfaces/artist';
import { artistQueries } from './artist';

export const createArtist = async (
  payload: ArtistCreateRequest,
): Promise<ArtistCreateResponse> => {
  const response = await axiosInstance.post<ArtistCreateResponse>(
    artistQueries.artist.endpoint,
    payload,
  );
  return response.data;
};

export const updateArtist = async (
  id: string,
  artist: { title: string },
): Promise<ArtistUpdateResponse> => {
  const response = await axiosInstance.put<ArtistUpdateResponse>(
    artistQueries.artistById(id).endpoint,
    artist,
  );
  return response.data;
};

export const fetchArtists = async (
  page: number = 1,
  limit: number = 10,
): Promise<ArtistsFetchResponse> => {
  const response = await axiosInstance.get<ArtistsFetchResponse>(
    artistQueries.artist.endpoint,
    { params: { page, limit } },
  );
  return response.data;
};

export const deleteArtistHard = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.delete<ArtistResponse>(
    artistQueries.deleteArtist(id).endpoint,
  );
  return response.data;
};

export const deleteArtistSoft = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.delete<ArtistResponse>(
    artistQueries.deleteArtist(id).endpoint,
  );
  return response.data;
};

export const fetchArtistById = async (id: string): Promise<ArtistResponse> => {
  const response = await axiosInstance.get<ArtistResponse>(
    artistQueries.artistById(id).endpoint,
  );
  return response.data;
};
