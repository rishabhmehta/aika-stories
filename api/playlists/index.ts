import { Playlist } from '@/interfaces/playlist';
import { axiosInstance } from '@/services/api/api-service';
import { playlistQueries } from '../react-query/playlists';
import { fileQueries } from '../react-query/file';
import { FileUploadRequest, FileUploadResponse } from '@/interfaces/files';
import { ApiResponse } from '@/interfaces';

export const getPlaylists = async (params?: Partial<Playlist>) => {
  const { data } = await axiosInstance.get(playlistQueries.playlists.endpoint, {
    params,
  });
  return data;
};

export const postPlaylist = async (params?: Partial<Playlist>) => {
  const { data } = await axiosInstance.post(
    playlistQueries.addPlaylist.endpoint,
    params,
  );
  return data;
};

export const getAudios = async (params?: Partial<Playlist>) => {
  const { data } = await axiosInstance.get(
    playlistQueries.playlistAudio.endpoint,
    { params },
  );
  return data;
};

export const updatePlaylistFields = async (
  playlistId: string | number,
  params?: Partial<Playlist>,
) => {
  const { data } = await axiosInstance.patch(
    playlistQueries.updatePlaylist(playlistId).endpoint,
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
  params?: Partial<Playlist>,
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

export const uploadFile = async (
  payload: FileUploadRequest,
): Promise<ApiResponse<FileUploadResponse>> => {
  const { data } = await axiosInstance.post(
    fileQueries.upload.endpoint,
    payload,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  return data;
};
