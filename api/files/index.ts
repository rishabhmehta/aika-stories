import { axiosInstance } from '@/services/api/api-service';
import {
  StatusResponse,
  UrlResponse,
  FileUploadResponse,
  FileUploadRequest,
  FILE_TYPE,
} from '@/interfaces/files';
import { fileQueries } from './files';

export const deleteFile = async (
  fileId: string,
): Promise<StatusResponse<boolean>> => {
  const response = await axiosInstance.delete<StatusResponse<boolean>>(
    fileQueries.fileById(fileId).endpoint,
  );
  return response.data;
};

export const generateSignedUrl = async (
  key: string,
  fileType: keyof typeof FILE_TYPE,
): Promise<UrlResponse> => {
  const response = await axiosInstance.get<UrlResponse>(
    fileQueries.signedUrl.endpoint,
    {
      params: { key, fileType },
    },
  );
  return response.data;
};

export const uploadFile = async (
  params: FileUploadRequest,
): Promise<FileUploadResponse> => {
  const response = await axiosInstance.post<FileUploadResponse>(
    fileQueries.upload.endpoint,
    params,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  return response.data;
};
