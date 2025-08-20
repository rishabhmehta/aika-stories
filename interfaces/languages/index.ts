import { ApiResponse, PaginationResponse } from '..';

export type LanguageResponse = ApiResponse<LanguageData>;

export type LanguageData = PaginationResponse<LanguageRecord>;

export interface LanguageRecord {
  _id: string;
  title: string;
  slug: string;
  status: boolean;
}
