'use client';

import { useSearchParams } from 'next/navigation';
import { usePlaylistById } from '../../../../hooks/queries/use-playlists';
import { AddPlaylistFormPage } from '../_components/playlist-form';

export default function EditPlaylistPage() {
  const searchParams = useSearchParams();

  const playlistId = searchParams.get('id');

  const { data: playlistData, isLoading } = usePlaylistById(
    playlistId || undefined,
  );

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
