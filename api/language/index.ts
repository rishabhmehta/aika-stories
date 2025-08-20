import { axiosInstance } from '@/services/api/api-service';
import { LanguageRecord, LanguageResponse } from '@/interfaces/languages';
import { languageQueries } from '../react-query/languages';

export const fetchLanguages = async (): Promise<LanguageResponse> => {
  const response = await axiosInstance.get<LanguageResponse>(
    languageQueries.language.endpoint,
  );
  return response.data;
};

export const createLanguage = async (
  language: Omit<LanguageRecord, '_id'>,
): Promise<LanguageResponse> => {
  const response = await axiosInstance.post<LanguageResponse>(
    languageQueries.language.endpoint,
    language,
  );
  return response.data;
};

export const updateLanguage = async (
  id: string,
  language: Partial<Omit<LanguageRecord, 'id'>>,
): Promise<LanguageResponse> => {
  const response = await axiosInstance.put<LanguageResponse>(
    `${languageQueries.language.endpoint}/${id}`,
    language,
  );
  return response.data;
};

export const deleteLanguage = async (id: string): Promise<LanguageResponse> => {
  const response = await axiosInstance.delete<LanguageResponse>(
    `${languageQueries.language.endpoint}/${id}`,
  );
  return response.data;
};
