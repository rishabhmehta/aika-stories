import { ApiResponse } from '..';

export interface FileIdResponse {
  fileId: string;
}

export type StatusResponse<T> = ApiResponse<T>;

export interface UrlResponse {
  statusCode: number;
  message: string;
  data: string;
  timestamp: string;
}

export const FILE_TYPE = {
  PUBLIC: 'PUBLIC',
  PRIVATE: 'PRIVATE',
} as const;

export const ACTION_TYPE = {
  USER_PROFILE: 'USER_PROFILE',
  CATEGORY_COVER: 'CATEGORY_COVER',
  PLAYLIST_COVER: 'PLAYLIST_COVER',
  ARTIST_PROFILE: 'ARTIST_PROFILE',
  AUDIO_COVER_IMAGE: 'AUDIO_COVER_IMAGE',
  AUDIO_FILES: 'AUDIO_FILES',
  AUDIO_OG_FILES: 'AUDIO_OG_FILES',
} as const;

export interface FileUploadData {
  _id: string;
  userId: string | null;
  categoryId: string | null;
  playlistId: string | null;
  artistId: string | null;
  fileType: keyof typeof FILE_TYPE;
  actionType: keyof typeof ACTION_TYPE;
  originalName: string;
  fileName: string;
  url: string;
  status: boolean;
  isDeleted: boolean;
  deletedAt: string | null;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export type FileUploadResponse = ApiResponse<FileUploadData>;

export interface FileUploadRequest {
  fileType: keyof typeof FILE_TYPE;
  actionType: keyof typeof ACTION_TYPE;
  file: File;
}
