'use client';

import { Select } from '@/components/ui/select';

import TopBar from '@/components/common/top-bar';
import MainLayout from '@/components/layout/main-layout';
// import { Search } from '@/components/ui/search';
// import { Card, CardContent } from '@/components/ui/card';
// import { LineChart } from '@/components/common/line-chart';
import {
  Calendar,
  // ChevronDown,
  // ChevronUp,
  CircleDollarSign,
  // Crown,
  // TimerIcon,
  // User2Icon,
  // Clock,
} from 'lucide-react';
// import { useQuery } from '@tanstack/react-query';

// import CardSkeleton from '@/components/ui/skeletons/card-skeleton';
// import ChartSkeleton from '@/components/ui/skeletons/chart-skeleton';
// import { getDashboardData } from '@/api/dashboard';
import { useFilters } from '@/hooks/use-filters';

const Dashboard = () => {
  const { filters, updateFilter } = useFilters({
    initialFilters: {
      dateRange: 'all',
      plan: 'free',
    },
  });

  // const { data: apiResponse, isLoading } = useQuery({
  //   queryKey: ['dashboardData', ...Object.values(filters)],
  //   queryFn: () =>
  //     getDashboardData({
  //       planType: filters.plan as string,
  //       filter: filters.dateRange as string,
  //     }),
  // });

  // const dashboardData = apiResponse?.data;

  // const getMetricIcon = (id: string) => {
  //   switch (id) {
  //     case 'totalActiveUsers':
  //       return User2Icon;
  //     case 'premiumUsers':
  //       return Crown;
  //     case 'dailyActiveUsers':
  //       return User2Icon;
  //     case 'totalHoursPlayed':
  //       return TimerIcon;
  //     case 'avgSessionDuration':
  //       return Clock;
  //     default:
  //       return User2Icon;
  //   }
  // };

  return (
    <>
      <TopBar>
        <div className="flex grow items-center justify-between">
          <h1 className="hidden sm:block">Dashboard</h1>
          {/* <Search placeholder="Search..." /> */}
        </div>
      </TopBar>
      <MainLayout className="space-y-4">
        {/* ANCHOR: Filters and Actions */}
        <section className="flex cursor-pointer items-center justify-between gap-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select
              icon={Calendar}
              placeholder="Select a time period"
              value={filters.dateRange as string}
              onChange={(value) => updateFilter('dateRange', value)}
              options={[
                { value: 'all', label: 'All' },
                { value: 'last_month', label: 'Last Month' },
                { value: 'last_3_months', label: 'Last 3 Months' },
                { value: 'last_6_months', label: 'Last 6 Months' },
                { value: 'last_12_months', label: 'Last 12 Months' },
              ]}
            />
            <Select
              icon={CircleDollarSign}
              placeholder="Select subscription type"
              value={filters.plan as string}
              onChange={(value) => updateFilter('plan', value)}
              options={[
                { value: 'all', label: 'All Subscriptions' },
                { value: 'premium', label: 'Premium' },
                { value: 'free', label: 'Free' },
              ]}
            />
          </div>
        </section>

        {/* ANCHOR: KEY METRICS */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold">Key Metrics</h2>
          {/* <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {isLoading ? (
              <>
                <CardSkeleton />
              </>
            ) : (
              dashboardData?.metrics.map((item) => {
                const IconComponent = getMetricIcon(item.id);
                return (
                  <Card
                    key={item.id}
                    className="cursor-pointer border-none drop-shadow-xs"
                  >
                    <CardContent className="space-y-1">
                      <div className="text-grayscale-500 flex items-center gap-2 text-xs font-semibold">
                        <IconComponent className="size-4" />
                        <p>{item.label}</p>
                      </div>
                      <p className="text-2xl font-bold">
                        {item.id === 'avgSessionDuration'
                          ? (item.value / 60).toFixed(2)
                          : item.value.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-1">
                        {item.change >= 0 ? (
                          <>
                            <ChevronUp className="text-success size-3" />
                            <p className="text-success text-xs font-medium">
                              {item.change}%
                            </p>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="text-failed size-3" />
                            <p className="text-failed text-xs font-medium">
                              {item.change}%
                            </p>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div> */}
        </section>

        {/* ANCHOR: CHARTS */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold">Growth & Retention Trends</h2>
          {/* <div className="flex flex-col gap-6 sm:flex-row">
            {isLoading ? (
              <>
                <ChartSkeleton />
              </>
            ) : (
              <>
                <LineChart
                  title="User Growth"
                  description="Monthly user growth statistics"
                  data={
                    (dashboardData?.userGrowthGraph || []) as unknown as {
                      [key: string]: unknown;
                    }[]
                  }
                  xKey="month"
                  lines={[
                    {
                      key: 'value',
                      label: 'New Users',
                      color: '#376BB7',
                      fill: '#376BB7',
                    },
                  ]}
                />
                <LineChart
                  title="User Retention"
                  description="Monthly user retention statistics"
                  data={
                    (dashboardData?.userRetentionGraph || []) as unknown as {
                      [key: string]: unknown;
                    }[]
                  }
                  xKey="month"
                  lines={[
                    {
                      key: 'value',
                      label: 'Retained Users',
                      color: '#F53210',
                      fill: '#F53210',
                    },
                  ]}
                />
              </>
            )}
          </div> */}
        </section>
      </MainLayout>
    </>
  );
};

export default Dashboard;
