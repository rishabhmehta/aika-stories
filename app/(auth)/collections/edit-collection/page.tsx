'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { getCollectionById } from '@/api/collection';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Collection, CreateCollectionPayload } from '@/interfaces/collections';
import { Playlist } from '@/interfaces/playlist';
import { toast } from '@/components/ui/toast';
import { updateCollection } from '@/api/collection';
import { AddCollectionFormPage } from '../_components/collection-form';
import { useMutation } from '@tanstack/react-query';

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
  const playlists = collectionData?.data?.collectionPlaylists || [];

  const formattedPlaylists =
    playlists
      .map((collectionPlaylist) => {
        if (typeof collectionPlaylist.playlistId !== 'string') {
          return {
            _id: collectionPlaylist.playlistId._id,
            name: collectionPlaylist.playlistId.name,
            description: collectionPlaylist.playlistId.description,
            premium: collectionPlaylist.playlistId.premium,
          } as Playlist;
        }
      })
      .filter((playlist): playlist is Playlist => !!playlist) || [];

  const formattedCollection: Collection | undefined = rawCollection
    ? ({
        ...rawCollection,
        status: rawCollection.status,
        playlistId: formattedPlaylists.map((playlist) => playlist?._id),
      } as Collection)
    : undefined;

  const { mutate: updateCollectionMutation } = useMutation({
    mutationFn: (data: Partial<CreateCollectionPayload>) =>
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

  const onFormSubmit = (data: Partial<CreateCollectionPayload>) => {
    updateCollectionMutation(data);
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
