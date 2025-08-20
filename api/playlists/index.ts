import { GetPlaylistsRequest, Playlist } from '@/interfaces/playlist';
import { axiosInstance } from '@/services/api/api-service';
import { playlistQueries } from '../react-query/playlists';

export const getPlaylists = async () => {
  const { data } = await axiosInstance.get(playlistQueries.playlists.endpoint);
  return data;
};

export const postPlaylist = async (params: GetPlaylistsRequest) => {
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
  params?: Partial<GetPlaylistsRequest>,
) => {
  const { data } = await axiosInstance.patch(
    playlistQueries.updatePlaylistById(playlistId).endpoint,
    params,
  );
  return data;
};

export const getPlaylistById = async (playlistId: string | number) => {
  const { data } = await axiosInstance.get(
    playlistQueries.getPlaylistById(playlistId).endpoint,
  );
  return data;
};
