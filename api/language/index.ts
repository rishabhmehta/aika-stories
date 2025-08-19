import { axiosInstance } from '@/services/api/api-service';
import { LanguageRecord, LanguageResponse } from '@/interfaces/languages';

export const fetchLanguages = async (): Promise<LanguageResponse> => {
  const response = await axiosInstance.get<LanguageResponse>('/languages');
  return response.data;
};

export const createLanguage = async (
  language: Omit<LanguageRecord, 'id'>,
): Promise<LanguageResponse> => {
  const response = await axiosInstance.post<LanguageResponse>(
    '/languages',
    language,
  );
  return response.data;
};

export const updateLanguage = async (
  id: string,
  language: Partial<Omit<LanguageRecord, 'id'>>,
): Promise<LanguageResponse> => {
  const response = await axiosInstance.put<LanguageResponse>(
    `/languages/${id}`,
    language,
  );
  return response.data;
};

export const deleteLanguage = async (id: string): Promise<LanguageResponse> => {
  const response = await axiosInstance.delete<LanguageResponse>(
    `/languages/${id}`,
  );
  return response.data;
};
