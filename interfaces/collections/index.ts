import { Playlist } from '../playlist';

export interface Collection {
  _id: string;
  name: string;
  description: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  collectionPlaylists: CollectionPlaylist[];
  collectionCoverImage: {
    _id: string;
    fileType: 'PUBLIC' | 'PRIVATE';
    actionType: 'COLLECTION_COVER' | string;
    originalName: string;
    fileName: string;
    url: string;
    addedBy: string;
    collectionId: string;
  };
  playlistCount: number;
  id: string;
}

export interface CollectionPlaylist {
  _id: string;
  collectionId: string;
  playlistId: Playlist | string;
  addedBy: string;
  __v: number;
  createdAt: string;
  updatedAt: string;
  playlist: Playlist;
  id: string;
}

export interface CreateCollectionPayload {
  name: string;
  description: string;
  status: boolean;
  premium: number;
  playlistId: string[];
}
