import { Playlist } from '@/interfaces/playlist';
import { axiosInstance } from '@/services/api/api-service';
import { playlistQueries } from '../react-query/playlists';
import { fileQueries } from '../react-query/file';
import { UploadFileRequest, UploadFileResponse } from '@/interfaces/upload';
import { ApiResponse } from '@/interfaces/common';

export const getPlaylists = async (params?: Partial<Playlist>) => {
  const { data } = await axiosInstance.get(playlistQueries.playlists.endpoint, {
    params,
  });
  return data;
};

export const postPlaylists = async (params?: Partial<Playlist>) => {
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

export const updatePlaylistFeilds = async (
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
  payload: UploadFileRequest,
): Promise<ApiResponse<UploadFileResponse>> => {
  const formData = new FormData();
  payload.files.forEach((file) => {
    formData.append('files', file);
  });
  formData.append('type', payload.type);
  formData.append('bucket_type', String(payload.bucket_type));

  const { data } = await axiosInstance.post(
    fileQueries.upload.endpoint,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  return data;
};
