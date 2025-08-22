import { axiosInstance } from '@/services/api/api-service';
import { dashboardQueries } from './dashboard';
import type { DashboardParams, DashboardData } from '@/interfaces/dashboard';
import type { ApiResponse } from '@/interfaces';

function buildDashboardQuery(params: DashboardParams): string {
  let query = `?planType=${params.planType}`;
  if (params.filter && params.filter.toLowerCase() !== 'all') {
    query += `&filter=${params.filter}`;
  }
  return query;
}

export const getDashboardData = async (
  params: DashboardParams,
): Promise<ApiResponse<DashboardData>> => {
  const response = await axiosInstance.get(
    dashboardQueries.dashboard.endpoint,
    {
      params: buildDashboardQuery(params),
    },
  );
  return response.data;
};
