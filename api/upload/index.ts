import { axiosInstance } from '@/services/api/api-service';
import type { ApiResponse } from '@/interfaces/common';
import {
  PresignedUrlResponse,
  UploadFileRequest,
  UploadFileResponse,
} from '@/interfaces/upload';
import { fileQueries } from '../react-query/file';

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

export const getPresignedUrl = async (
  filePath: string | undefined,
): Promise<ApiResponse<PresignedUrlResponse>> => {
  if (!filePath) {
    throw new Error('File path is required');
  }
  const presignedResponse = await axiosInstance.post(
    fileQueries.accessFile.endpoint,
    {
      filePath,
    },
  );
  return presignedResponse.data;
};
