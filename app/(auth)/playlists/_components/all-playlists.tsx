'use client';

import TopBar from '@/components/common/top-bar';
import PaginatedDataTable from '@/components/ui/paginated-data-table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Playlist } from '@/interfaces/playlist';
import { ColumnDef } from '@tanstack/react-table';
import { useQuery } from '@tanstack/react-query';
import { getPlaylists } from '@/api/playlists';
import {
  CircleDashed,
  Crown,
  CreditCard,
  Star,
  SunMoon,
  // View,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useFilters } from '@/hooks/use-filters';
import { Search } from '@/components/ui/search';
import { useState } from 'react';
import MainLayout from '@/components/layout/main-layout';
import { Select } from '@/components/ui/select';
import { PlaylistActions } from './action-menu';
import Link from 'next/link';
import { playlistQueries } from '@/api/react-query/playlists';
import ViewPlaylistDialog from './view-playlist-dialog';

export function AllPlaylists() {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewPlaylistId, setViewPlaylistId] = useState<string | null>(null);

  const { filters: selectedFilters, updateFilter } = useFilters({
    initialFilters: {
      search: '',
      status: 'all',
      planType: 'all',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: [playlistQueries.playlists.key, currentPage, selectedFilters],
    queryFn: () => {
      const params: Record<string, number | string> = {
        page: currentPage,
        limit: 10,
      };

      if (selectedFilters?.search) {
        params.name = String(selectedFilters.search);
      }
      if (selectedFilters?.status && selectedFilters.status !== 'all') {
        params.status = Number(selectedFilters.status);
      }
      if (selectedFilters?.planType && selectedFilters.planType !== 'all') {
        params.premium = selectedFilters.planType === 'plan' ? 1 : 0;
      }

      return getPlaylists(params);
    },
  });

  const playlists = data?.data.records || [];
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
        { value: '1', label: 'Active' },
        { value: '0', label: 'Inactive' },
      ],
    },
    {
      id: 'planType',
      icon: CreditCard,
      placeholder: 'Subscription',
      options: [
        { value: 'all', label: 'All' },
        { value: 'free', label: 'Free' },
        { value: 'plan', label: 'Premium' },
      ],
    },
  ];

  const columns: ColumnDef<Playlist>[] = [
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
      header: 'Playlist Name',
      cell: ({ row }) => {
        const playlist = row.original as Playlist;
        return (
          <div className="flex items-center gap-2">
            {playlist.featured && (
              <Star className="h-4 w-4 text-yellow-500" fill="currentColor" />
            )}
            <span className="capitalize">{row.getValue('name')}</span>
            {playlist.recommended && <SunMoon className="h-4 w-4" />}
          </div>
        );
      },
    },
    {
      id: 'sessions',
      header: 'No. of Sessions',
      cell: ({ row }) => {
        const playlist = row.original as Playlist;
        const audioCount = playlist.audios.length ?? 0;
        return (
          <span className="inline-block h-5 w-24 rounded-md bg-gray-200 text-center font-normal">
            {audioCount} Sessions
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
      accessorKey: 'premium',
      header: 'Subscription',
      cell: ({ row }) => {
        const value = row.getValue('premium') === 1 ? 'premium' : 'free';
        return (
          <Badge className="flex items-center gap-1 capitalize" variant={value}>
            {value === 'premium' && <Crown className="h-4 w-4" />}
            {value === 'premium' ? 'Premium' : 'Free'}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const value = row.getValue('status') === 1 ? 'active' : 'inactive';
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
        const playlist = row.original;
        const playlistId = playlist._id ?? '';
        const status = String(playlist.status);
        const isFeatured = Boolean(playlist.featured);
        const isRecommended = Boolean(playlist.recommended);

        return (
          <PlaylistActions
            playlistId={playlistId}
            currentStatus={status}
            isFeatured={isFeatured}
            isRecommended={isRecommended}
            setViewPlaylistId={setViewPlaylistId}
          />
        );
      },
    },
  ];

  return (
    <>
      <TopBar>
        <h1 className="hidden sm:block">Playlists</h1>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Search
            placeholder="Search..."
            value={selectedFilters.search as string}
            onChange={(e) => {
              handleFilterChange('search', e.target.value);
            }}
          />
          <Link href={'/playlists/add-playlist'}>
            <Button>Add New Playlist</Button>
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
          data={playlists}
          columns={columns}
          isLoading={isLoading}
          onPageChange={handlePageChange}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPrevPage}
          totalCount={data?.data?.total ?? 0}
        />
      </MainLayout>

      {viewPlaylistId && (
        <ViewPlaylistDialog
          open={viewPlaylistId !== null}
          playlistId={viewPlaylistId}
          onOpenClose={() => {
            if (viewPlaylistId) {
              setViewPlaylistId(null);
            }
          }}
        />
      )}
    </>
  );
}
