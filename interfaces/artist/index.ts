import { ApiResponse, PaginationResponse } from '..';

export const ARTIST_TYPE = {
  NARRATOR: 'NARRATOR',
  WRITER: 'WRITER',
} as const;

export type ArtistType = keyof typeof ARTIST_TYPE;

export interface Artist {
  _id: string;
  title: string;
  status: boolean;
  type: ArtistType;
}

export interface NarratorArtist extends Artist {
  type: typeof ARTIST_TYPE.NARRATOR;
}

export interface WriterArtist extends Artist {
  type: typeof ARTIST_TYPE.WRITER;
}

export type ArtistResponse = ApiResponse<Artist>;

export interface ArtistCreateRequest {
  title: string;
  status: boolean;
  type: ArtistType;
}

export interface ArtistCreateResponse extends ArtistResponse {
  data: Artist;
}

export interface ArtistUpdateResponse extends ArtistResponse {
  data: Artist;
}

export type ArtistsFetchResponse = ApiResponse<PaginationResponse<Artist>>;
