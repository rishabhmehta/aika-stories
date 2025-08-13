import { User } from '../auth';
import { type Category } from '../categories';
import { Cursor } from '../common';

export interface Content {
  _id: string;
  category_id: Pick<Category, '_id' | 'name'>;
  name: string;
  description: string;
  type: string;
  content_type: string;
  cover_image: string;
  file: string;
  file_extension: string;
  file_duration: string;
  featured: number;
  recommended: number;
  premium: number;
  status: number;
  addedBy: Pick<User, '_id' | 'name' | 'email'>;
  updatedBy: Pick<User, '_id' | 'name' | 'email'>;
  artist_id: Pick<User, '_id' | 'name'>;
  playlist_id: string;
  createdAt: string;
  updatedAt: string;
  slug: string;
  tags: string[];
  __v: number;
}

export interface ContentsData {
  audios: Content[];
  nextCursor: Cursor | null;
}

export interface ContentsParams {
  category: string;
  search: string;
  status: string;
  subscription: string;
  lastCreatedAt?: string | undefined;
  lastId?: string | undefined;
}

export interface ArtistResponse {
  artists: Artist[];
  nextCursor: string | null;
}

export interface Artist {
  _id: string;
  name: string;
  addedBy: Pick<User, '_id' | 'name' | 'email'>;
  status: number;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}

export type AddArtistRequest = {
  name: string;
};

export interface AddArtistResponse {
  name: string;
  addedBy: string;
  status: number;
  _id: string;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}

export interface AddNewAudiobookRequest {
  name: string;
  description: string;
  category_id: string;
  language_id?: string;
  type: 'published' | 'draft';
  content_type: string;
  premium: 1 | 0;
  featured: 1 | 0;
  recommended: 0 | 1;
  cover_image: string;
  file_url: string;
  file_extension: string;
  file_duration: number;
  artist_id: string;
  playlist_id: string;
}

export type AddNewAudiobookResponse = Content;
