'use client';

import TopBar from '@/components/common/top-bar';
import PaginatedDataTable from '@/components/ui/paginated-data-table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Collection } from '@/interfaces/collections';
import { ColumnDef } from '@tanstack/react-table';
import { useQuery } from '@tanstack/react-query';
import { getCollections } from '@/api/collection';
import { CircleDashed } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useFilters } from '@/hooks/use-filters';
import { Search } from '@/components/ui/search';
import { useState } from 'react';
import MainLayout from '@/components/layout/main-layout';
import { Select } from '@/components/ui/select';
import { CollectionActions } from './action-menu';
import { collectionsQueries } from '@/api/react-query/collections';
import Link from 'next/link';

export const columns: ColumnDef<Collection>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        className="bg-white"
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
        className="bg-white"
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    accessorKey: 'name',
    header: 'Collection Name',
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <span className="capitalize">{row.getValue('name')}</span>
        </div>
      );
    },
  },
  {
    id: 'sessions',
    header: 'No. of Playlists',
    cell: ({ row }) => {
      const collection = row.original as Collection;
      const audioCount = collection.playlistCount ?? 0;
      return (
        <span className="inline-block h-5 w-24 rounded-md bg-gray-200 text-center font-normal">
          {audioCount} Playlists
        </span>
      );
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Created On',
    cell: ({ row }) => (
      <div>
        {new Date(row.getValue('createdAt')).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })}
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const collection = row.original as Collection;
      const value = collection.status ? 'active' : 'inactive';
      return (
        <Badge className="capitalize" variant={value}>
          {value}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const collection = row.original;
      const collectionId = collection._id ?? '';
      const status = collection.status;

      return (
        <CollectionActions
          collectionId={collectionId}
          currentStatus={String(status)}
        />
      );
    },
  },
];

export function AllCollections() {
  const [currentPage, setCurrentPage] = useState(1);

  const { filters: selectedFilters, updateFilter } = useFilters({
    initialFilters: {
      search: '',
      status: 'all',
      planType: 'all',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: [
      collectionsQueries.collections.Key,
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
      if (selectedFilters?.status && selectedFilters.status !== 'all') {
        params.type = String(selectedFilters.status);
      }

      return getCollections(params);
    },
  });

  const collections = data?.data?.records || [];
  const totalPages = data?.data?.total || 1;
  const hasNextPage = (data?.data?.lastPage || 0) > (data?.data?.page || 0);
  const hasPrevPage = (data?.data?.page || 0) > 1;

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

  const filters = [
    {
      id: 'status',
      icon: CircleDashed,
      placeholder: 'Status',
      options: [
        { value: 'all', label: 'All' },
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
      ],
    },
  ];

  return (
    <>
      <TopBar>
        <h1 className="hidden sm:block">Collections</h1>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Search
            placeholder="Search..."
            value={selectedFilters.search as string}
            onChange={(e) => {
              handleFilterChange('search', e.target.value);
            }}
          />
          <Link href="/collections/add-collection">
            <Button>Add New Collection</Button>
          </Link>
        </div>
      </TopBar>

      <MainLayout className="items-start justify-start space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <Select
                key={filter.id}
                value={selectedFilters[filter.id] as string}
                onChange={(value: string) =>
                  handleFilterChange(filter.id, value)
                }
                options={filter.options}
                icon={Icon}
                placeholder={filter.placeholder}
                className="max-w-md justify-start"
              />
            );
          })}
        </div>

        <div className="my-4" />

        <PaginatedDataTable
          data={collections}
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
