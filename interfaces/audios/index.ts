export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface AudioData {
  _id: string;
  title: string;
  description: string;
  tags: AudioTags | string[];
  categoryId: Category;
  artistId: Artist;
  languageId: Language;
  totalDuration: number;
  premium: boolean;
  metaTags?: MetaTags;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  slug?: string;
  audioFile: AudioFile;
  audioCoverImage: AudioFile;
  ogFiles?: AudioFile[];
}

export interface AudioTags {
  mood: string;
  type: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: string;
  description: string;
  status: boolean;
  isDefault: boolean;
}

export interface Artist {
  _id: string;
  title: string;
  status: boolean;
}

export interface Language {
  _id: string;
  title: string;
  status: boolean;
}

export interface MetaTags {
  keywords: string[];
  description: string;
}

export interface AudioFile {
  _id: string;
  fileType: string;
  actionType: string;
  originalName: string;
  fileName: string;
  url: string;
  addedBy: string;
  audioId: string;
}

export interface AudioFetchResponse {
  records: AudioData[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

export interface AudioSoftDeleteResponse {
  message: string;
}

export interface CreateAudioRequest {
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  artistId: string;
  languageId: string;
  totalDuration: number;
  premium: boolean;
  metaTags: {
    keywords: string[];
    description: string;
  };
  audioFileId: string;
  audioCoverImageId: string;
  ogFileIds: string[];
}
