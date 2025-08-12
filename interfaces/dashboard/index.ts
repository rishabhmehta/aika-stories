export interface Metric {
  id: string;
  label: string;
  value: number;
  change: number;
}

export interface UserGrowthGraph {
  month: string;
  value: number;
}

export interface UserRetentionGraph {
  month: string;
  value: number;
}

export interface DashboardData {
  metrics: Metric[];
  userGrowthGraph: UserGrowthGraph[];
  userRetentionGraph: UserRetentionGraph[];
}

export interface DashboardParams {
  planType: string;
  filter: string;
}
