export enum CollectionType {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export interface Collection {
  _id: string;
  title: string;
  description: string;
  type: CollectionType;
  status: number; // 1 for active, 0 for inactive
  addedBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
  collectionPlaylistCount: number;
}

export interface CreateCollectionPayload {
  title: string;
  description: string;
  type: CollectionType;
  premium: number;
  playlistId: string[];
}
