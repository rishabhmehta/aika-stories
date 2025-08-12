import { Cursor } from '../common';

export interface Language {
  _id: string;
  name: string;
  status: number;
  addedBy?: string;
  createdAt?: string;
  updatedAt?: string;
  slug?: string;
  __v?: number;
}

export interface LanguagesResponse {
  languages: Language[];
  nextCursor: Cursor | null;
}

export type AddLanguageRequest = Pick<Language, 'name'>;

export interface AddLanguageResponse {
  code: number;
  message: string;
  data: Language;
}
