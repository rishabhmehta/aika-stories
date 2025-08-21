'use client';

import { useSearchParams } from 'next/navigation';
import { getPlaylistById } from '@/api/playlists';
import { useQuery } from '@tanstack/react-query';
import { Playlist } from '@/interfaces/playlist';
import { AddPlaylistFormPage } from '../_components/playlist-form';
import { AudioData } from '@/interfaces/audios';

export default function EditPlaylistPage() {
  const searchParams = useSearchParams();

  const playlistId = searchParams.get('id');

  const { data: playlistData, isLoading } = useQuery({
    queryKey: ['playlists', playlistId],
    queryFn: () => getPlaylistById(playlistId as string),
    enabled: !!playlistId,
  });

  const rawPlaylist = playlistData?.data;
  const audioSessions = rawPlaylist?.audios?.reduce(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (acc: AudioData[], audios: any) => {
      acc.push(audios.audioId as AudioData);
      return acc;
    },
    [],
  );

  const formattedSessions = audioSessions?.map((audio: Partial<AudioData>) => {
    return {
      _id: audio._id,
      name: audio.title || 'Unnamed Session',
      file_duration: 0,
    };
  });

  const formattedPlaylist: Playlist | undefined = rawPlaylist
    ? ({
        ...rawPlaylist,
        audioId: formattedSessions.map((audio: AudioData) => audio._id),
        audios: audioSessions,
      } as Playlist)
    : undefined;

  if (isLoading) {
    return <div>Loading playlist data...</div>;
  }

  return (
    <AddPlaylistFormPage
      key={`playlist-${playlistId}`}
      defaultValues={formattedPlaylist}
      mode="edit"
    />
  );
}
