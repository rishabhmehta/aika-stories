export interface LanguageResponse {
  statusCode: number;
  message: string;
  data: LanguageData;
  timestamp: string;
}

export interface LanguageData {
  records: LanguageRecord[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
}

export interface LanguageRecord {
  _id: string;
  title: string;
  slug: string;
  status: boolean;
}
