'use client';

import TopBar from '@/components/common/top-bar';
import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { Search, X, FileText, Check, Plus, Loader2 } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from '@tanstack/react-query';
import { createCollection } from '@/api/collection';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import { useCreateForm } from '@/contexts/form-context';
import { Playlist } from '@/interfaces/playlist';
import { Collection, CollectionType } from '@/interfaces/collections';
import { FieldGroup } from '@/components/common/field-group';
import { BreadcrumbNav } from '@/components/breadcrumb-nav';
import { CreateCollectionPayload } from '@/interfaces/collections';
import { getPlaylists } from '@/api/playlists';
import { collectionsQueries } from '@/api/react-query/collections';

interface AddCollectionPageProps {
  onFormSubmit?: (data: CreateCollectionPayload) => void;
  deleteCollection?: () => void;
  defaultValues?: Collection;
  mode?: 'add' | 'edit';
  initialSelectedPlaylists?: Playlist[];
}

export function AddCollectionFormPage({
  onFormSubmit,
  defaultValues,
  mode = 'add',
  initialSelectedPlaylists = [],
}: AddCollectionPageProps) {
  const router = useRouter();
  const { register } = useCreateForm();
  const queryClient = useQueryClient();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPlaylists, setSelectedPlaylists] = useState<Playlist[]>(
    initialSelectedPlaylists,
  );
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const isEditMode = mode === 'edit';

  const collectionNameField = register({
    name: 'title',
    initialValue: defaultValues?.title || '',
    required: true,
    validate: (value): string | undefined => {
      if (!value?.trim()) {
        return 'Collection name is required';
      }
      if (value.length > 100) {
        return 'Collection name must be less than 100 characters';
      }
      return undefined;
    },
  });

  const collectionDescriptionField = register({
    name: 'description',
    initialValue: defaultValues?.description || '',
    required: false,
    validate: (value): string | undefined => {
      if (value && value.length > 500) {
        return 'Description must be less than 500 characters';
      }
      return undefined;
    },
  });

  const typeField = register({
    name: 'type',
    initialValue: defaultValues?.type || CollectionType.ACTIVE,
    required: false,
  });

  const { mutate: addCollection, isPending } = useMutation({
    mutationKey: [collectionsQueries.collection.Key],
    mutationFn: createCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [collectionsQueries.collection.Key],
      });

      toast.success(
        `Collection ${isEditMode ? 'updated' : 'added'} successfully`,
      );
      router.push('/collections');
    },
    onError: (error: Error) => {
      setIsSubmitting(false);
      toast.failed(error?.message || 'Something went wrong');
    },
  });

  const {
    data: playlistData,
    isLoading,
    error: playlistError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [collectionsQueries.collection.Key, searchQuery],
    queryFn: ({ pageParam = 1 }) => {
      const params = {
        page: pageParam,
        limit: 10,
        ...(searchQuery && { name: searchQuery }),
      };
      return getPlaylists(params);
    },
    getNextPageParam: (lastPage, allPages) => {
      const currentPage = allPages.length;
      const returnedItems = lastPage.data?.playlists?.length || 0;
      if (returnedItems === 10) {
        return currentPage + 1;
      }
      return undefined;
    },
    enabled: isSearchFocused && !isSubmitting,
    initialPageParam: 1,
  });

  const filteredPlaylists = useMemo<Playlist[]>(() => {
    if (!playlistData?.pages) return [];

    return playlistData.pages.flatMap((page) => page.data?.playlists || []);
  }, [playlistData]);

  useEffect(() => {
    const loadMoreElement = loadMoreRef.current;
    if (!loadMoreElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (
          target.isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !isLoading &&
          isSearchFocused &&
          !isSubmitting
        ) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: '100px',
        threshold: 0.1,
      },
    );

    observer.observe(loadMoreElement);

    return () => {
      observer.unobserve(loadMoreElement);
    };
  }, [
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isSearchFocused,
    isSubmitting,
    fetchNextPage,
  ]);

  const addPlaylistToCollection = useCallback(
    (playlist: Playlist): void => {
      if (!selectedPlaylists.some((p) => p._id === playlist._id)) {
        setSelectedPlaylists((prev) => [...prev, playlist]);
        toast.success(`"${playlist.name}" added to collection`);
      } else {
        toast.success(`"${playlist.name}" is already in your collection`);
      }
    },
    [selectedPlaylists],
  );

  const isPlaylistSelected = useCallback(
    (playlistId: string): boolean => {
      return selectedPlaylists.some((p) => p._id === playlistId);
    },
    [selectedPlaylists],
  );

  const removePlaylist = useCallback((id: string): void => {
    setSelectedPlaylists((prev) =>
      prev.filter((playlist) => playlist._id !== id),
    );
    toast.success('Playlist removed from collection');
  }, []);

  const handlePublish = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!collectionNameField.value?.trim()) {
        toast.failed('Collection name is required');
        return;
      }

      if (selectedPlaylists.length === 0) {
        toast.failed('Please add at least one playlist to the collection');
        return;
      }

      setIsSubmitting(true);
      setIsSearchFocused(false);

      const collectionData = {
        title: collectionNameField.value.trim(),
        description: collectionDescriptionField.value?.trim() || '',
        type: typeField.value,
        playlistId: selectedPlaylists
          .map((playlist) => playlist._id || '')
          .filter(Boolean),
      } as CreateCollectionPayload;

      if (isEditMode && onFormSubmit) {
        onFormSubmit(collectionData);
      } else {
        addCollection(collectionData);
      }
    },
    [
      collectionNameField.value,
      collectionDescriptionField.value,
      typeField.value,
      selectedPlaylists,
      isEditMode,
      onFormSubmit,
      addCollection,
    ],
  );

  const handleSearchFocus = useCallback((): void => {
    if (!isSubmitting) {
      setIsSearchFocused(true);
    }
  }, [isSubmitting]);

  const handleSearchBlur = useCallback((): void => {
    if (!isSubmitting) {
      setTimeout(() => {
        setIsSearchFocused(false);
      }, 200);
    }
  }, [isSubmitting]);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar>
        <BreadcrumbNav />
        <div className="ml-auto flex items-center gap-3">
          <Button
            type="submit"
            form="playlist-form"
            disabled={isPending || isSubmitting}
            className="rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50 sm:px-6"
          >
            {isPending
              ? isEditMode
                ? 'Updating...'
                : 'Publishing...'
              : isEditMode
                ? 'Update'
                : 'Publish'}
          </Button>
        </div>
      </TopBar>

      <form
        id="playlist-form"
        onSubmit={handlePublish}
        className="flex flex-grow flex-col gap-6 p-4 sm:p-6 lg:flex-row"
      >
        <div className="w-full space-y-6 lg:w-3/5">
          <div className="space-y-4">
            <FieldGroup>
              <Label className="text-xs font-medium">Collection Name *</Label>
              <Input
                type="text"
                placeholder="Enter collection name"
                value={collectionNameField.value}
                onChange={(e) => collectionNameField.onChange(e.target.value)}
                onBlur={collectionNameField.onBlur}
                className="text-xs"
                disabled={isSubmitting}
                maxLength={100}
                required
              />
              {collectionNameField.error && (
                <p className="text-xs text-red-500" role="alert">
                  {collectionNameField.error}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <Label className="text-xs font-medium">
                Collection Description
              </Label>
              <Textarea
                placeholder="Enter collection description (optional)"
                value={collectionDescriptionField.value}
                onChange={(e) =>
                  collectionDescriptionField.onChange(e.target.value)
                }
                onBlur={collectionDescriptionField.onBlur}
                className="min-h-20 text-xs"
                disabled={isSubmitting}
                maxLength={500}
              />
              {collectionDescriptionField.error && (
                <p className="text-xs text-red-500" role="alert">
                  {collectionDescriptionField.error}
                </p>
              )}
            </FieldGroup>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <span className="text-base font-medium">Mark as Active</span>
              <Switch
                checked={typeField.value === CollectionType.ACTIVE}
                onCheckedChange={(checked) =>
                  typeField.onChange(
                    checked ? CollectionType.ACTIVE : CollectionType.INACTIVE,
                  )
                }
                disabled={isSubmitting}
                aria-label="Mark as active"
              />
            </div>
          </div>
        </div>

        <div className="w-full rounded-lg bg-gray-100 p-4 sm:p-6 lg:w-2/5">
          <h3 className="mb-4 text-lg font-semibold">Add Playlists</h3>

          <div className="relative mb-4">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <Input
              ref={searchInputRef}
              type="text"
              placeholder="Search playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              className="w-full rounded-md border border-gray-300 bg-white py-2 pr-4 pl-10 transition-colors"
              disabled={isSubmitting}
            />
          </div>

          {isSearchFocused && !isSubmitting && (
            <div className="mb-6 space-y-3">
              <h4 className="text-sm font-medium text-gray-700">
                {searchQuery ? 'Search Results' : 'Available Playlists'}
              </h4>
              {isLoading ? (
                <div className="py-4 text-center text-gray-500">
                  Loading playlists...
                </div>
              ) : playlistError ? (
                <div className="py-4 text-center text-red-500">
                  Error loading playlists
                </div>
              ) : filteredPlaylists.length === 0 ? (
                <div className="py-4 text-center text-gray-500">
                  No playlists found
                </div>
              ) : (
                <div className="max-h-60 space-y-2 overflow-y-auto">
                  {filteredPlaylists.map((playlist) => {
                    const isSelected = isPlaylistSelected(playlist._id || '');
                    return (
                      <button
                        key={playlist._id}
                        type="button"
                        className={`flex w-full cursor-pointer items-center justify-between rounded-md p-3 transition-all duration-200 ${
                          isSelected
                            ? 'border border-blue-200 bg-blue-50 shadow-sm'
                            : 'border border-transparent bg-white hover:bg-gray-50 hover:shadow-sm'
                        }`}
                        onClick={() => addPlaylistToCollection(playlist)}
                        onMouseDown={(e) => e.preventDefault()}
                        disabled={isSubmitting}
                        aria-label={`${isSelected ? 'Remove' : 'Add'} ${playlist.name} ${isSelected ? 'from' : 'to'} collection`}
                      >
                        <div className="flex items-center">
                          <div
                            className={`mr-3 flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                              isSelected
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {isSelected ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </div>
                          <div className="text-left">
                            <p
                              className={`text-sm font-medium ${
                                isSelected ? 'text-blue-700' : 'text-gray-900'
                              }`}
                            >
                              {playlist.name}
                            </p>
                            {playlist.description && (
                              <p className="text-xs text-gray-500">
                                {playlist.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {playlist.premium === 1 && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">
                              Premium
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}

                  {/* Auto-loading sentinel element */}
                  {hasNextPage && (
                    <div ref={loadMoreRef} className="flex justify-center py-4">
                      {isFetchingNextPage && (
                        <div className="flex items-center gap-2 text-gray-500">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="text-sm">
                            Loading more playlists...
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">
              Selected Playlists
            </h4>
            {selectedPlaylists.length > 0 && (
              <span className="text-xs text-gray-500">
                {selectedPlaylists.length} playlist
                {selectedPlaylists.length !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>

          <div className="space-y-2">
            {selectedPlaylists.length === 0 ? (
              <div className="rounded-md border border-dashed border-gray-300 py-6 text-center text-gray-500">
                <p className="text-sm">No playlists selected</p>
                <p className="mt-1 text-xs">
                  Search and click playlists to add them
                </p>
              </div>
            ) : (
              selectedPlaylists.map((playlist) => (
                <div
                  key={playlist._id}
                  className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
                >
                  <div className="flex min-w-0 flex-1 items-center">
                    <div className="mr-3 flex h-5 w-5 items-center justify-center">
                      <FileText className="h-4 w-4 text-gray-700" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {playlist.name}
                        </p>
                      </div>
                      {playlist.description && (
                        <p className="truncate text-xs text-gray-500">
                          {playlist.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="ml-2 flex items-center gap-2">
                    {playlist.premium === 1 && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-amber-800">
                        Premium
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePlaylist(playlist._id || '');
                      }}
                      className="cursor-pointer p-1 text-red-400 transition-colors hover:text-red-600"
                      aria-label={`Remove ${playlist.name} from collection`}
                      disabled={isSubmitting}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
