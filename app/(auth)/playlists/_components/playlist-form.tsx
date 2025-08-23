'use client';

import TopBar from '@/components/common/top-bar';
import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Search, X, FileText, Check, Plus } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPlaylist, updatePlaylistById } from '@/api/playlists';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import { useCreateForm } from '@/contexts/form-context';
import { Playlist, PostPlaylistRequest } from '@/interfaces/playlist';
import { BreadcrumbNav } from '@/components/breadcrumb-nav';
// import { formatDuration } from '@/utils/formatted-duration';
import { CoverImageUploader } from './cover-image-uploader';
import { playlistQueries } from '@/api/playlists/playlists';
import { FieldGroup } from '@/components/common/field-group';
import { uploadFile } from '@/api/files';
import { useContentData } from '../../content/_hooks/use-content-data';
import { AudioData } from '@/interfaces/audios';

interface AddPlaylistPageProps {
  onFormSubmit?: () => void;
  deletePlaylist?: () => void;
  defaultValues?: Playlist;
  mode?: 'add' | 'edit';
}

export function AddPlaylistFormPage({
  onFormSubmit,
  defaultValues,
  mode = 'add',
}: AddPlaylistPageProps) {
  const router = useRouter();
  const { register } = useCreateForm();
  const queryClient = useQueryClient();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSessions, setSelectedSessions] = useState<AudioData[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const coverImagesField = register<(File | string)[]>({
    name: 'coverImages',
    initialValue: defaultValues?.playlistCoverImage?.url
      ? [defaultValues.playlistCoverImage?.url]
      : ([] as File[]),
    validate: (value): string | undefined => {
      if (value && value.length > 0) {
        const file = value[0];
        if (file instanceof File) {
          const validTypes = ['image/jpeg', 'image/png'];
          if (!validTypes.includes(file.type)) {
            return 'Please select a JPEG or PNG image';
          }
          const maxSize = 5 * 1024 * 1024;
          if (file.size > maxSize) {
            return 'File size must be less than 5MB';
          }
        }
      }
      return undefined;
    },
  });

  const isEditMode = mode === 'edit';

  const playlistNameField = register({
    name: 'name',
    initialValue: defaultValues?.name || '',
    required: true,
    validate: (value): string | undefined => {
      if (!value?.trim()) {
        return 'Playlist name is required';
      }
      if (value.length > 100) {
        return 'Playlist name must be less than 100 characters';
      }
      return undefined;
    },
  });

  const playlistDescriptionField = register({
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

  const recommendedField = register({
    name: 'recommended',
    initialValue: defaultValues?.recommended || false,
    required: false,
  });

  const featuredField = register({
    name: 'featured',
    initialValue: Boolean(defaultValues?.featured),
    required: false,
  });

  const premiumField = register({
    name: 'premium',
    initialValue: defaultValues?.premium,
    required: false,
  });

  const { mutateAsync: addPlaylist, isPending } = useMutation({
    mutationKey: [playlistQueries.playlists.key],
    mutationFn: postPlaylist,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [playlistQueries.playlists.key],
      });
      toast.success(
        `Playlist ${isEditMode ? 'updated' : 'added'} successfully`,
      );
      router.push('/playlists');
    },
    onError: (error: Error) => {
      setIsSubmitting(false);
      toast.failed(error?.message || 'Something went wrong');
    },
  });

  const { mutateAsync: updatePlaylist } = useMutation({
    mutationKey: [playlistQueries.playlists.key],
    mutationFn: (payload: PostPlaylistRequest) =>
      updatePlaylistById(defaultValues?._id as string, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [playlistQueries.playlists.key],
      });
      toast.success(
        `Playlist ${isEditMode ? 'updated' : 'added'} successfully`,
      );
      router.push('/playlists');
    },
    onError: (error: Error) => {
      setIsSubmitting(false);
      toast.failed(error?.message || 'Something went wrong');
    },
  });

  const {
    data: sessionsData,
    isLoading,
    error: audioError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useContentData({ search: searchQuery }, searchQuery.length > 0);

  useEffect(() => {
    if (
      !loadMoreRef.current ||
      !hasNextPage ||
      isFetchingNextPage ||
      !isSearchFocused
    )
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      {
        threshold: 1.0,
        rootMargin: '50px',
      },
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, isSearchFocused]);

  useEffect(() => {
    if (isEditMode && defaultValues?.audioPlaylist) {
      const formattedSessions =
        defaultValues.audioPlaylist
          ?.map((audioPlaylist) => audioPlaylist.audio)
          .filter((audio) => !!audio) || [];
      setSelectedSessions(formattedSessions);
    }
  }, [isEditMode, defaultValues?.audioPlaylist]);

  const filteredSessions = useMemo<AudioData[]>(() => {
    if (!sessionsData?.pages) return [];
    return sessionsData.pages.flatMap((page) => page.records || []);
  }, [sessionsData]);

  const addSessionToPlaylist = useCallback(
    (audio: AudioData): void => {
      if (!selectedSessions.some((s) => s._id === audio._id)) {
        setSelectedSessions((prev) => [...prev, audio]);
        toast.success(`"${audio.title}" added to playlist`);
      } else {
        toast.success(`"${audio.title}" is already in your playlist`);
      }
    },
    [selectedSessions],
  );

  const isAudioSelected = useCallback(
    (audioId: string): boolean => {
      return selectedSessions.some((s) => s._id === audioId);
    },
    [selectedSessions],
  );

  const removeSession = useCallback((id: string): void => {
    setSelectedSessions((prev) => prev.filter((audio) => audio._id !== id));
    toast.success('Session removed from playlist');
  }, []);

  const handlePublish = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!playlistNameField.value?.trim()) {
        toast.failed('Playlist name is required');
        return;
      }

      if (selectedSessions.length === 0) {
        toast.failed('Please add at least one session to the playlist');
        return;
      }

      setIsSubmitting(true);
      setIsSearchFocused(false);

      let finalImageId = defaultValues?.playlistCoverImage?._id || '';

      if (coverImagesField.value[0] instanceof File) {
        try {
          const uploadResponse = await uploadFile({
            fileType: 'PUBLIC',
            file: coverImagesField.value[0] as File,
            actionType: 'PLAYLIST_COVER',
          });
          finalImageId = uploadResponse.data._id;
        } catch {
          setIsSubmitting(false);
          toast.failed('Failed to upload image');
          return;
        }
      }
      const playlistData: PostPlaylistRequest = {
        name: playlistNameField.value.trim(),
        description: playlistDescriptionField.value?.trim() || '',
        recommended: recommendedField.value,
        featured: featuredField.value,
        premium: premiumField.value || false,
        audioIds: selectedSessions.map((audio) => audio._id),
        addedByType: 'ADMIN', // TODO: implement user roles
        playlistCoverImageId: finalImageId,
      };

      if (isEditMode) {
        await updatePlaylist(playlistData);
      } else {
        await addPlaylist(playlistData);
      }
      onFormSubmit?.();
    },
    [
      playlistNameField.value,
      selectedSessions,
      coverImagesField.value,
      defaultValues,
      playlistDescriptionField.value,
      recommendedField.value,
      featuredField.value,
      premiumField.value,
      isEditMode,
      onFormSubmit,
      updatePlaylist,
      addPlaylist,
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
        {/* Left side form fields */}
        <div className="w-full space-y-6 lg:w-3/5">
          <div className="space-y-4">
            <FieldGroup>
              <Label className="text-xs font-medium">Playlist Name *</Label>
              <Input
                type="text"
                placeholder="Enter playlist name"
                value={playlistNameField.value}
                onChange={(e) => playlistNameField.onChange(e.target.value)}
                onBlur={playlistNameField.onBlur}
                className="text-xs"
                disabled={isSubmitting}
                maxLength={100}
                required
              />
              {playlistNameField.error && (
                <p className="text-xs text-red-500" role="alert">
                  {playlistNameField.error}
                </p>
              )}
            </FieldGroup>

            <FieldGroup>
              <Label className="text-xs font-medium">
                Playlist Description
              </Label>
              <Textarea
                placeholder="Enter playlist description (optional)"
                value={playlistDescriptionField.value}
                onChange={(e) =>
                  playlistDescriptionField.onChange(e.target.value)
                }
                onBlur={playlistDescriptionField.onBlur}
                className="min-h-20 text-xs"
                disabled={isSubmitting}
                maxLength={500}
              />
            </FieldGroup>
          </div>

          <div className="space-y-4">
            <CoverImageUploader
              coverImages={coverImagesField.value}
              onValueChange={coverImagesField.onChange}
              onBlur={coverImagesField.onBlur}
              disabled={isSubmitting}
            />

            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <span className="text-base font-medium">
                Recommend as Routine
              </span>
              <Switch
                checked={recommendedField.value}
                onCheckedChange={recommendedField.onChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <span className="text-base font-medium">Mark as Featured</span>
              <Switch
                checked={featuredField.value}
                onCheckedChange={featuredField.onChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <span className="text-base font-medium">Premium Content</span>
              <Switch
                checked={premiumField.value}
                onCheckedChange={(checked) => premiumField.onChange(checked)}
                disabled={isSubmitting}
              />
            </div>
          </div>
        </div>

        <div className="w-full rounded-lg bg-gray-100 p-4 sm:p-6 lg:w-2/5">
          <h3 className="mb-4 text-lg font-semibold">Add Audiobooks</h3>

          <div className="relative mb-4">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <Input
              ref={searchInputRef}
              type="text"
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              className="w-full rounded-md border border-gray-300 bg-white py-2 pr-4 pl-10 transition-colors outline-none"
              disabled={isSubmitting}
            />
          </div>

          {isSearchFocused && !isSubmitting && (
            <div className="mb-6 space-y-3">
              <h4 className="text-sm font-medium text-gray-700">
                {searchQuery ? 'Search Results' : 'Available Audiobooks'}
                {filteredSessions.length > 0 && (
                  <span className="ml-2 text-xs text-gray-500">
                    ({filteredSessions.length} loaded)
                  </span>
                )}
              </h4>

              {isLoading ? (
                <div className="py-4 text-center text-gray-500">
                  Loading audiobooks...
                </div>
              ) : audioError ? (
                <div className="py-4 text-center text-red-500">
                  Error loading audiobooks
                </div>
              ) : filteredSessions.length === 0 ? (
                <div className="py-4 text-center text-gray-500">
                  No audiobooks found
                </div>
              ) : (
                <div className="max-h-60 space-y-2 overflow-y-auto">
                  {filteredSessions.map((audio) => {
                    const isSelected = isAudioSelected(audio._id);
                    return (
                      <button
                        key={audio._id}
                        type="button"
                        className={`flex w-full cursor-pointer items-center justify-between rounded-md p-3 transition-all duration-200 ${
                          isSelected
                            ? 'border border-blue-200 bg-blue-50 shadow-sm'
                            : 'border border-transparent bg-white hover:bg-gray-50 hover:shadow-sm'
                        }`}
                        onClick={() => addSessionToPlaylist(audio)}
                        onMouseDown={(e) => e.preventDefault()}
                        disabled={isSubmitting}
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
                              {audio.title}
                            </p>
                            {audio.category?.title && (
                              <p className="text-xs text-gray-500">
                                {audio.category.title}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {audio.premium && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">
                              Premium
                            </span>
                          )}
                          {/* {audio.audioFile && (
                            <span className="text-xs text-gray-500">
                              {formatDuration(audio.audioFile.duration)}
                            </span>
                          )} */}
                        </div>
                      </button>
                    );
                  })}

                  {hasNextPage && (
                    <div ref={loadMoreRef} className="py-4 text-center">
                      {isFetchingNextPage ? (
                        <div className="flex items-center justify-center text-gray-500">
                          <div className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-b"></div>
                          <span className="text-sm">
                            Loading next 10 sessions...
                          </span>
                        </div>
                      ) : null}

                      {!hasNextPage && filteredSessions.length > 0 && (
                        <div className="border-t py-2 text-center text-xs text-gray-500">
                          All {filteredSessions.length} sessions loaded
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
              Selected Audiobooks
            </h4>
            {selectedSessions.length > 0 && (
              <span className="text-xs text-gray-500">
                {selectedSessions.length} audiobook
                {selectedSessions.length !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>

          <div className="space-y-2">
            {selectedSessions.length === 0 ? (
              <div className="rounded-md border border-dashed border-gray-300 py-6 text-center text-gray-500">
                <p className="text-sm">No audiobooks selected</p>
                <p className="mt-1 text-xs">
                  Search and click audiobooks to add them
                </p>
              </div>
            ) : (
              selectedSessions.map((audio) => (
                <div
                  key={audio._id}
                  className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 shadow-sm"
                >
                  <div className="flex min-w-0 flex-1 items-center">
                    <div className="mr-3 flex h-5 w-5 items-center justify-center">
                      <FileText className="h-4 w-4 text-gray-700" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {audio?.title}
                        </p>
                        {/* {audio.audioFile && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-xs whitespace-nowrap text-gray-500">
                              {formatDuration(audio.audioFile.duration)}
                            </span>
                          </>
                        )} */}
                      </div>
                      {audio.category?.title && (
                        <p className="truncate text-xs text-gray-500">
                          {audio.category.title}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="ml-2 flex items-center gap-2">
                    {audio.premium && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-amber-800">
                        Premium
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSession(audio._id);
                      }}
                      className="cursor-pointer p-1 text-red-400 transition-colors hover:text-red-600"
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
