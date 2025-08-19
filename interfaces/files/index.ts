export interface FileIdResponse {
  fileId: string;
}

export interface StatusResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface UrlResponse {
  statusCode: number;
  message: string;
  data: string;
  timestamp: string;
}

export interface FileUploadData {
  id: string;
  userId: string | null;
  categoryId: string | null;
  playlistId: string | null;
  artistId: string | null;
  fileType: string;
  actionType: string;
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

export interface FileUploadResponse {
  statusCode: number;
  message: string;
  data: FileUploadData;
  timestamp: string;
}
