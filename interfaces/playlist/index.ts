import { Category } from '../categories';
import { Cursor } from '../common';
import { Artist } from '../content';
import { LoginUser, User } from './../auth/index';

export interface Playlist {
  audios: never[];
  _id?: string;
  addedBy?: string | null;
  adminAddedBy?: LoginUser & {
    _id: string;
  };
  name: string;
  image?: string;
  description?: string;
  status?: number;
  premium?: number;
  featured?: boolean;
  recommended?: boolean;
  audioCount?: number;
  search?: string;
  page?: number;
  limit?: number;
  coverImage?: string;
  audioId?: string[];
  createdAt?: string;
  updatedAt?: string;
  slug?: string;
}

export interface PlaylistResponse {
  playlists: Playlist[];
  nextCursor: Cursor | null;
}

export interface AddPlaylistRequest {
  name: string;
  description?: string;
  image?: string;
}

export interface AddPlaylistResponse {
  code: number;
  message: string;
  data: Playlist;
}

export interface AudioSession {
  _id: string;
  name: string;
  description: string;
  type: string;
  content_type: string;
  cover_image: string;
  file: string;
  file_extension: string;
  file_duration: number;
  featured: number;
  recommended: number;
  premium: number;
  status: number;
  addedBy: User;
  updatedBy: User | null;
  artist_id: Artist;
  playlist_id: string | null;
  audio_playlist_id: string | null;
  category_id: Category;
  createdAt: string;
  updatedAt: string;
  slug: string;
  __v: number;
}
