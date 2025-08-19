'use client';

import { fetchCategories } from '@/api/categories';
import TopBar from '@/components/common/top-bar';
import MainLayout from '@/components/layout/main-layout';
import { Button } from '@/components/ui/button';
import { Search } from '@/components/ui/search';
import { AudioData, AudioFetchResponse } from '@/interfaces/audios';
import { useQuery } from '@tanstack/react-query';
import { PlusIcon, Shapes } from 'lucide-react';

import { useRouter } from 'next/navigation';
import { useFilters } from '@/hooks/use-filters';
import { useMemo } from 'react';
import CardSkeleton from '@/components/ui/skeletons/card-skeleton';
import ContentFilters from './_components/content-filters';
import { useContentData } from './_hooks/use-content-data';
import { useIntersectionObserver } from './_hooks/use-intersection-observer';
import ContentList from './_components/content-list';

const Content = () => {
  const router = useRouter();

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => fetchCategories(1, 100),
  });

  const categoryOptions = useMemo(
    () => categoriesData?.data.records ?? [],
    [categoriesData],
  );

  const filters = [
    {
      id: 'category',
      icon: Shapes,
      placeholder: 'Categories',
      options: [
        { value: 'all', label: 'All' },
        ...categoryOptions.map((category) => ({
          value: category.id,
          label: category.title,
        })),
      ],
    },
    {
      id: 'subscription',
      icon: Shapes,
      placeholder: 'Subscription',
      options: [
        { value: 'all', label: 'All' },
        { value: '0', label: 'Free' },
        { value: '1', label: 'Premium' },
      ],
    },
  ];

  const { filters: selectedFilters, updateFilter } = useFilters({
    initialFilters: {
      category: '',
      status: '',
      subscription: '',
      search: '',
    },
  });

  const {
    data: apiResponse,
    isLoading,
    // error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useContentData(selectedFilters);

  const contents = useMemo(() => {
    return apiResponse?.pages.reduce(
      (acc: AudioData[], page: AudioFetchResponse) => {
        return [...acc, ...(page?.records ?? [])];
      },
      [],
    );
  }, [apiResponse?.pages]);

  const loadMoreRef = useIntersectionObserver(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <>
      <TopBar>
        <div className="flex grow items-center justify-between">
          <h1 className="hidden sm:block">Content Management</h1>
          <div className="flex items-center gap-2">
            <Search
              placeholder="Search..."
              value={selectedFilters.search as string}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
            <Button
              className="rounded-full font-bold"
              onClick={() => router.push('/content/add-audiobook')}
            >
              <PlusIcon />
              <p className="hidden sm:block">Add Audiobook</p>
            </Button>
          </div>
        </div>
      </TopBar>
      <MainLayout className="space-y-4 px-0">
        {/* Filters */}
        <ContentFilters
          filters={filters}
          selectedFilters={selectedFilters}
          updateFilter={updateFilter}
        />

        {/* Audiobooks */}
        {isLoading ? (
          <section className="grid grid-cols-1 gap-4 px-4 sm:max-h-[calc(100vh-8rem)] sm:grid-cols-2 sm:overflow-y-scroll sm:p-4 xl:grid-cols-3 2xl:grid-cols-4">
            <CardSkeleton cards={8} />
          </section>
        ) : contents ? (
          <ContentList
            contents={contents}
            loadMoreRef={loadMoreRef}
            isFetchingNextPage={isFetchingNextPage}
          />
        ) : null}
        {/* {error && (
          <div className="flex h-full w-full items-center justify-center">
            <p>Error: {error.message}</p>
          </div>
        )} */}
      </MainLayout>
    </>
  );
};

export default Content;
