'use client';

import { useParams, useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { DialogTitle } from '@radix-ui/react-dialog';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { AudioPlayer } from '@/components/ui/audio-player';
import { useQueries, useQuery } from '@tanstack/react-query';
import { getPresignedUrl } from '@/api/upload';
import { getPlaylistById } from '@/api/playlists';
import { AudioSession } from '@/interfaces/playlist';

export default function AudioModal() {
  const params = useParams();
  const router = useRouter();

  const contentId = (params.id as string).split('-')[1];

  const {
    data: apiResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['content', contentId],
    queryFn: () => getPlaylistById(contentId),
    enabled: !!contentId,
  });

  const playlist = apiResponse?.data?.playlist;
  const audios: AudioSession[] = apiResponse?.data?.audios || [];

  const audioFiles = audios.map((audio: AudioSession) => audio.file);
  const presignedQueries = useQueries({
    queries: audioFiles.map((file) => ({
      queryKey: ['audio', file],
      queryFn: () => getPresignedUrl(file),
      enabled: !!file,
    })),
  });

  if (!contentId) {
    return null;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading content</div>;
  }

  if (!playlist) {
    return <div>No playlist found</div>;
  }

  return (
    <Dialog open onOpenChange={() => router.back()}>
      <DialogContent className="flex h-[80vh] max-h-[600px] flex-col">
        <DialogHeader className="border-b-accent w-full flex-shrink-0 border-b-1">
          <DialogTitle className="text-primary text-base font-bold">
            Playlist Details
          </DialogTitle>
        </DialogHeader>

        {/* Fixed header content - playlist info */}
        <div className="flex-shrink-0 space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-[120px] w-[120px]">
              <AvatarImage src={playlist.coverImage} alt="Cover Image" />
            </Avatar>

            <div className="flex h-full flex-col justify-between pt-5">
              <h2 className="text-primary text-base font-bold">
                {playlist.name}
              </h2>
              <p className="text-primary pb-10 text-sm">
                {playlist.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="session">{playlist.totalCount} Sessions</Badge>
            <Badge variant={playlist.status === 1 ? 'published' : 'draft'}>
              {playlist.status === 1 ? 'Published' : 'Draft'}
            </Badge>
          </div>
        </div>

        {/* Scrollable sessions list */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto pr-2">
            <div className="flex flex-col gap-4">
              {audios.map((audio, idx) => {
                const presignedData = presignedQueries[idx]?.data;
                const audioUrl = presignedData?.data?.data || audio.file;
                return (
                  <div
                    key={audio._id}
                    className="flex flex-col gap-2 border-b pb-2 last:border-b-0"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-12 w-12">
                        <AvatarImage
                          src={audio.cover_image}
                          alt="Cover Image"
                        />
                      </Avatar>
                      <div>
                        <h2 className="text-primary text-xs font-bold">
                          {audio.name}
                        </h2>
                        <p className="text-grayscale-500 text-xs font-medium">
                          {audio.description}
                        </p>
                        <p className="text-grayscale-400 text-xs">
                          {audio.artist_id?.name}
                        </p>
                      </div>
                    </div>
                    {audioUrl && <AudioPlayer src={audioUrl} />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
