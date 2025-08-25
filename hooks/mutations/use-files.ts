'use client';

import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import { uploadFile } from '@/api/files';
import type { FileUploadRequest, FileUploadResponse } from '@/interfaces/files';

export function useUploadFile(
  options?: UseMutationOptions<
    FileUploadResponse,
    Error,
    FileUploadRequest,
    unknown
  >,
) {
  return useMutation<FileUploadResponse, Error, FileUploadRequest>({
    mutationKey: ['file-upload'],
    mutationFn: (payload) => uploadFile(payload),
    ...options,
  });
}
