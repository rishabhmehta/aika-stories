import { PaginationResponse } from '..';
import { FILE_TYPE } from '../files';
import { NarratorArtist, WriterArtist } from '../artist';

export interface AudioData {
  _id: string;
  title: string;
  description: string;
  tags: AudioTags | string[];
  category: Category;
  language: Language;
  playlist: Playlist;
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
  ISBN: string;
  narratorArtists: NarratorArtist[];
  writerArtists: WriterArtist[];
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

export interface Language {
  _id: string;
  title: string;
  status: boolean;
}

export interface Playlist {
  _id: string;
  name: string;
  description: string;
  premium: boolean;
  recommended: boolean;
  featured: boolean;
  status: boolean;
  addedByType: string;
  createdAt: string;
  updatedAt: string;
}

export interface MetaTags {
  keywords: string[];
  description: string;
}

export interface AudioFile {
  _id: string;
  fileType: keyof typeof FILE_TYPE;
  actionType: string;
  originalName: string;
  fileName: string;
  url: string;
  addedBy: string;
  audioId: string;
}

export type AudioFetchResponse = PaginationResponse<AudioData>;

export interface AudioSoftDeleteResponse {
  message: string;
}

export interface CreateAudioRequest {
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  languageId: string;
  playlistId: string;
  totalDuration: number;
  premium: boolean;
  // metaTags: {
  //   keywords: string[];
  //   description: string;
  // };
  audioFileId: string;
  audioCoverImageId: string;
  // ogFileIds: string[];
  ISBN: string;
  writerArtistIds: string[];
  narratorArtistIds: string[];
}
