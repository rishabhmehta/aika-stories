import { axiosInstance } from '@/services/api/api-service';
import {
  StatusResponse,
  UrlResponse,
  FileUploadResponse,
} from '@/interfaces/files';

export const deleteFile = async (
  fileId: string,
): Promise<StatusResponse<boolean>> => {
  const response = await axiosInstance.delete<StatusResponse<boolean>>(
    `/files/${fileId}`,
  );
  return response.data;
};

export const generateSignedUrl = async (): Promise<UrlResponse> => {
  const response = await axiosInstance.get<UrlResponse>('/files/signed-url');
  return response.data;
};

export const uploadFile = async (
  formData: FormData,
): Promise<FileUploadResponse> => {
  const response = await axiosInstance.post<FileUploadResponse>(
    '/files/upload',
    formData,
  );
  return response.data;
};
