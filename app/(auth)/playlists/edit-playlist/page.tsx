'use client';

import { useSearchParams } from 'next/navigation';
import { getPlaylistById } from '@/api/playlists';
import { useQuery } from '@tanstack/react-query';
import { AddPlaylistFormPage } from '../_components/playlist-form';

export default function EditPlaylistPage() {
  const searchParams = useSearchParams();

  const playlistId = searchParams.get('id');

  const { data: playlistData, isLoading } = useQuery({
    queryKey: ['playlists', playlistId],
    queryFn: () => getPlaylistById(playlistId as string),
    enabled: !!playlistId,
  });

  if (isLoading) {
    return <div>Loading playlist data...</div>;
  }

  return (
    <AddPlaylistFormPage
      key={`playlist-${playlistId}`}
      defaultValues={playlistData?.data}
      mode="edit"
    />
  );
}
