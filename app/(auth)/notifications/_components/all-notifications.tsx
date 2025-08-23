'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import TopBar from '@/components/common/top-bar';
import PaginatedDataTable from '@/components/ui/paginated-data-table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Search } from '@/components/ui/search';
import { Select } from '@/components/ui/select';
import MainLayout from '@/components/layout/main-layout';
import { Notification } from '@/interfaces/notifications';
import { ColumnDef } from '@tanstack/react-table';
import { getNotifications } from '@/api/notifications';
import { CircleDashed, ListFilter } from 'lucide-react';
import { useFilters } from '@/hooks/use-filters';
import { NotificationsActions } from './actions-menu';
import { formatSentTo } from '@/utils/notification-utils';
import { notificationsQueries } from '@/api/notifications/notifications';
import { typeStyles } from '@/constants';
import Link from 'next/link';

export const columns: ColumnDef<Notification>[] = [
  {
    id: 'select',
    size: 40,
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    maxSize: 300,
    accessorKey: 'title',
    header: 'Notification Title',
    cell: ({ row }) => (
      <div className="overflow-hidden overflow-ellipsis capitalize">
        {row.getValue('title')}
      </div>
    ),
  },
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ row }) => {
      const type = (row.original.type as string).toLowerCase();
      const customClass = typeStyles[type] || 'active';
      return (
        <Badge className={`${customClass}`}>
          {formatSentTo(type.toLowerCase())}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'sentTo',
    header: 'Sent to',
    cell: ({ row }) => (
      <div>
        {formatSentTo((row.getValue('sentTo') as string).toLocaleLowerCase())}
      </div>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Sent on',
    cell: ({ row }) => (
      <div>
        {new Date(row.getValue('createdAt')).toLocaleDateString('en-GB', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })}
      </div>
    ),
  },
  {
    accessorKey: 'deliveryType',
    header: 'Status',
    cell: ({ row }) => {
      const deliveryType = row.getValue('deliveryType') as string;
      const variant = deliveryType === 'scheduled' ? 'inactive' : 'active';
      const label = deliveryType === 'scheduled' ? 'Scheduled' : 'Sent';
      return (
        <Badge variant={variant} className="capitalize">
          {label}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const notification = row.original;
      return <NotificationsActions notificationId={notification._id} />;
    },
  },
];

export function AllNotifications() {
  const [currentPage, setCurrentPage] = useState(1);

  const { filters: selectedFilters, updateFilter } = useFilters({
    initialFilters: {
      search: '',
      deliveryType: '',
      notificationType: '',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: [
      notificationsQueries.notifications.Key,
      currentPage,
      selectedFilters,
    ],
    queryFn: () => {
      const params: Record<string, number | string> = {
        page: currentPage,
        limit: 10,
      };

      if (selectedFilters?.search) {
        params.search = String(selectedFilters.search);
      }
      if (
        selectedFilters?.deliveryType &&
        selectedFilters.deliveryType !== 'all'
      ) {
        params.deliveryType = String(selectedFilters.deliveryType);
      }
      if (
        selectedFilters?.notificationType &&
        selectedFilters.notificationType !== 'all'
      ) {
        params.type = String(selectedFilters.notificationType);
      }

      return getNotifications(params);
    },
  });

  const notifications = data?.data?.records || [];
  const totalPages = data?.data?.total || 1;
  const hasNextPage = (data?.data?.lastPage || 1) > currentPage;
  const hasPrevPage = (data?.data?.page || 1) > 1;

  const handleFilterChange = (filterId: string, value: string) => {
    setCurrentPage(1);
    updateFilter(filterId, value);
  };

  const handlePageChange = (delta: number) => {
    setCurrentPage((prev) => {
      const newPage = prev + delta;
      if (newPage < 1 || newPage > totalPages) return prev;
      return newPage;
    });
  };

  const filters: {
    id: keyof typeof selectedFilters;
    icon: React.ElementType;
    placeholder: string;
    options: { value: string; label: string }[];
  }[] = [
    {
      id: 'notificationType',
      icon: ListFilter,
      placeholder: 'Notification Type',
      options: [
        { value: 'REMINDER', label: 'Reminder' },
        { value: 'SUBSCRIPTION_ALERT', label: 'Subscription Alert' },
        { value: 'NEW_CONTENT_ALERT', label: 'New Content Alert' },
        { value: 'PROMOTIONAL', label: 'Promotional' },
      ],
    },
    {
      id: 'deliveryType',
      icon: CircleDashed,
      placeholder: 'Status',
      options: [
        { value: 'IMMEDIATE', label: 'Sent' },
        { value: 'SCHEDULED', label: 'Scheduled' },
      ],
    },
  ];

  return (
    <>
      <TopBar>
        <h1 className="hidden sm:block">Notification Management</h1>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Search
            placeholder="Search notifications..."
            value={selectedFilters.search as string}
            onChange={(e) => {
              handleFilterChange('search', e.target.value);
            }}
          />
          <Link href={'/notifications/add-notifications'}>
            <Button>Add New Notification</Button>
          </Link>
        </div>
      </TopBar>

      <MainLayout className="items-start justify-start space-y-4">
        <div className="flex w-full flex-col gap-2 sm:flex-row">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <Select
                key={filter.id}
                value={selectedFilters[filter.id] || 'all'}
                onChange={(value: string) =>
                  handleFilterChange(filter.id, value)
                }
                options={filter.options}
                icon={Icon}
                placeholder={filter.placeholder}
                className="bg-muted text-muted-foreground hover:bg-muted/80 w-full sm:w-auto"
              />
            );
          })}
        </div>

        <PaginatedDataTable
          data={notifications}
          columns={columns}
          isLoading={isLoading}
          onPageChange={handlePageChange}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPrevPage}
          totalCount={data?.data?.total ?? 0}
        />
      </MainLayout>
    </>
  );
}
