export interface Artist {
  id: string;
  title: string;
  status: boolean;
}

export interface GenericResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export type ArtistResponse = GenericResponse<Artist>;

export interface ArtistCreateResponse extends ArtistResponse {
  data: Artist;
}

export interface ArtistUpdateResponse extends ArtistResponse {
  data: Artist;
}

export interface ArtistsFetchResponse
  extends GenericResponse<{
    records: Artist[];
    total: number;
    page: number;
    limit: number;
    lastPage: number;
  }> {
  data: {
    records: Artist[];
    total: number;
    page: number;
    limit: number;
    lastPage: number;
  };
}
