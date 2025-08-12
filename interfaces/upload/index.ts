export interface UploadFileRequest {
  type:
    | 'audio'
    | 'category'
    | 'playlist'
    | 'profile'
    | 'routine'
    | 'audio-image';
  files: File[];
  bucket_type: 'public' | 'private';
}

export interface UploadFileResponse {
  url: string;
  filename: string;
  originalname: string;
  mimetype: string;
  size: number;
}

export interface PresignedUrlResponse {
  data: string;
}
