import { ApiResponse, PaginationResponse } from '..';

export interface Artist {
  id: string;
  title: string;
  status: boolean;
}

export type ArtistResponse = ApiResponse<Artist>;

export interface ArtistCreateResponse extends ArtistResponse {
  data: Artist;
}

export interface ArtistUpdateResponse extends ArtistResponse {
  data: Artist;
}

export type ArtistsFetchResponse = ApiResponse<PaginationResponse<Artist>>;
