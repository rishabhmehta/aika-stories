import { PostPlaylistRequest, Playlist } from '@/interfaces/playlist';
import { axiosInstance } from '@/services/api/api-service';
import { playlistQueries } from '../react-query/playlists';
import { ApiResponse, PaginationResponse } from '@/interfaces';

export const getPlaylists = async (
  params?: Record<string, unknown>,
): Promise<ApiResponse<PaginationResponse<Playlist>>> => {
  const { data } = await axiosInstance.get(playlistQueries.playlists.endpoint, {
    params,
  });
  return data;
};

export const postPlaylist = async (params: PostPlaylistRequest) => {
  const { data } = await axiosInstance.post(
    playlistQueries.addPlaylist.endpoint,
    params,
  );
  return data;
};

export const deletePlaylist = async (
  playlistId: string | number,
  params?: Partial<Playlist>,
) => {
  const { data } = await axiosInstance.delete(
    playlistQueries.deletePlaylist(playlistId).endpoint,
    { data: params },
  );
  return data;
};

export const updatePlaylistById = async (
  playlistId: string | number,
  params?: Partial<PostPlaylistRequest>,
) => {
  const { data } = await axiosInstance.patch(
    playlistQueries.updatePlaylistById(playlistId).endpoint,
    params,
  );
  return data;
};

export const getPlaylistById = async (
  playlistId: string | number,
): Promise<ApiResponse<Playlist>> => {
  const { data } = await axiosInstance.get(
    playlistQueries.getPlaylistById(playlistId).endpoint,
  );
  return data;
};
