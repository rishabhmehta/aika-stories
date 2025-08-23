import { AudioData } from '../audios';

interface AudioPlaylist {
  audio: AudioData;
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
  isDeleted: false;
  deletedAt: null;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  updatedBy: string;
  playlistCoverImage: {
    _id: string;
    playlistId: string;
    fileType: string;
    actionType: string;
    originalName: string;
    fileName: string;
    url: string;
    addedBy: string;
  };
  audioPlaylist: AudioPlaylist[];
  audioCount: number;
}

export interface PostPlaylistRequest {
  name: string;
  description: string;
  premium: boolean;
  recommended: boolean;
  featured: boolean;
  addedByType?: string;
  playlistCoverImageId: string;
  audioIds: string[];
}
