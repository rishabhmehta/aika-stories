'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { getCollectionById } from '@/api/collection';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Collection, CollectionType } from '@/interfaces/collections';
import { Playlist } from '@/interfaces/playlist';
import { toast } from '@/components/ui/toast';
import { updateCollection } from '@/api/collection';
import { AddCollectionFormPage } from '../_components/collection-form';
import { useMutation } from '@tanstack/react-query';

interface EditCollectionData {
  title: string;
  description: string;
  type: CollectionType;
  premium: number;
  playlistId: string[];
}

export default function EditCollectionPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const collectionId = searchParams.get('id');

  const { data: collectionData, isLoading } = useQuery({
    queryKey: ['collections', collectionId],
    queryFn: () => getCollectionById(collectionId as string),
    enabled: !!collectionId,
  });

  const rawCollection = collectionData?.data;
  const playlists = collectionData?.data?.playlists || [];

  const formattedPlaylists = playlists.map((playlist: Partial<Playlist>) => {
    return {
      _id: playlist._id,
      name: playlist.name || 'Unnamed Playlist',
      description: playlist.description || '',
      premium: playlist.premium || 0,
    } as Playlist;
  });

  const formattedCollection: Collection | undefined = rawCollection
    ? ({
        ...rawCollection,
        type:
          rawCollection.type === 'active'
            ? CollectionType.ACTIVE
            : CollectionType.INACTIVE,
        playlistId: formattedPlaylists.map(
          (playlist: Playlist) => playlist._id,
        ),
      } as Collection)
    : undefined;

  const { mutate: updateCollectionMutation } = useMutation({
    mutationFn: (data: Partial<Collection>) =>
      updateCollection(collectionId as string, data),
    onSuccess: () => {
      toast.success('Collection updated successfully');
      router.push('/collections');
      queryClient.invalidateQueries({
        queryKey: ['collections', collectionId],
      });
    },
    onError: (error: Error) => {
      toast.failed(error.message ?? 'Failed to update collection');
    },
  });

  const onFormSubmit = (data: EditCollectionData) => {
    const apiData = {
      ...data,
      playlistId: Array.isArray(data.playlistId)
        ? data.playlistId
        : formattedPlaylists.map((playlist: Playlist) => playlist._id),
    };

    updateCollectionMutation(apiData);
  };

  if (isLoading) {
    return <div>Loading collection data...</div>;
  }

  return (
    <AddCollectionFormPage
      key={`collection-${collectionId}`}
      onFormSubmit={onFormSubmit}
      defaultValues={formattedCollection}
      mode="edit"
      initialSelectedPlaylists={formattedPlaylists}
    />
  );
}
