'use client';

import { useRef, useCallback, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { AudioPlayer } from '@/components/ui/audio-player';
import { useQueries } from '@tanstack/react-query';
import { generateSignedUrl } from '@/api/files';
import { usePlaylistById } from '../../../../hooks/queries/use-playlists';

export default function ViewPlaylistDialog({
  open,
  onOpenClose,
  playlistId,
}: {
  open: boolean;
  onOpenClose: () => void;
  playlistId: string;
}) {
  const audioRefs = useRef<Map<number, HTMLAudioElement>>(new Map());
  const currentlyPlayingRef = useRef<number | null>(null);

  const { data: apiResponse, isLoading, error } = usePlaylistById(playlistId);

  const playlist = apiResponse?.data;

  const audioPlaylist = playlist?.audioPlaylist || [];

  const audioFiles = audioPlaylist
    .map((audioPlaylist) => audioPlaylist.audio)
    .filter((audio) => !!audio);

  console.log('Audio files:', audioFiles);

  const presignedQueries = useQueries({
    queries: audioFiles.map((file) => ({
      queryKey: ['audio', file],
      queryFn: () => generateSignedUrl(file.audioFile.fileName, 'PRIVATE'),
      enabled: !!file,
    })),
  });

  const pauseAllAudio = useCallback(() => {
    audioRefs.current.forEach((audioElement) => {
      if (audioElement && !audioElement.paused) {
        audioElement.pause();
        audioElement.currentTime = 0;
      }
    });

    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach((audio) => {
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  }, []);

  const handleAudioPlay = useCallback(
    (playingIndex: number) => {
      pauseAllAudio();

      currentlyPlayingRef.current = playingIndex;

      const targetAudio = audioRefs.current.get(playingIndex);
      if (targetAudio && targetAudio.paused) {
        setTimeout(() => {
          targetAudio.play().catch(console.error);
        }, 10);
      }
    },
    [pauseAllAudio],
  );

  const setAudioRef = useCallback(
    (index: number, element: HTMLAudioElement | null) => {
      if (element) {
        audioRefs.current.set(index, element);
      } else {
        audioRefs.current.delete(index);
      }
    },
    [],
  );

  useEffect(() => {
    const handleGlobalPlay = (event: Event) => {
      const target = event.target as HTMLAudioElement;
      if (target.tagName === 'AUDIO') {
        let playingIndex = -1;
        audioRefs.current.forEach((audioElement, index) => {
          if (audioElement === target) {
            playingIndex = index;
          } else if (audioElement && !audioElement.paused) {
            audioElement.pause();
          }
        });

        if (playingIndex !== -1) {
          currentlyPlayingRef.current = playingIndex;
        }
      }
    };

    document.addEventListener('play', handleGlobalPlay, true);

    return () => {
      document.removeEventListener('play', handleGlobalPlay, true);
    };
  }, []);

  // Pause any playing audio when the dialog is closed
  useEffect(() => {
    if (!open) {
      pauseAllAudio();
      currentlyPlayingRef.current = null;
    }
  }, [open, pauseAllAudio]);

  return (
    <Dialog open={open} onOpenChange={onOpenClose}>
      <DialogContent className="flex h-[80vh] max-h-[600px] flex-col">
        <DialogHeader className="border-b-accent w-full flex-shrink-0 border-b-1">
          <DialogTitle className="text-primary text-base font-bold">
            Playlist Details
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-1 items-center justify-center">
            Loading...
          </div>
        ) : error ? (
          <div className="flex flex-1 items-center justify-center text-red-500">
            Error loading content
          </div>
        ) : !playlist ? (
          <div className="flex flex-1 items-center justify-center">
            No playlist found
          </div>
        ) : (
          <>
            <div className="flex-shrink-0 space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-[120px] w-[120px]">
                  <AvatarImage
                    src={playlist?.playlistCoverImage?.url}
                    alt="Cover Image"
                  />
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
                <Badge variant="session">
                  {playlist.audioPlaylist.length} Audiobooks
                </Badge>
                <Badge variant={playlist.status ? 'published' : 'draft'}>
                  {playlist.status ? 'Published' : 'Draft'}
                </Badge>
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto pr-2">
                <div className="flex flex-col gap-4">
                  {audioFiles.map((audio, idx) => {
                    const presignedData = presignedQueries[idx]?.data;
                    const audioUrl =
                      presignedData?.data || audio?.audioFile?.url;

                    const artistNames = [
                      ...(audio?.narratorArtists ?? []).map((a) => a.title),
                      ...(audio?.writerArtists ?? []).map((a) => a.title),
                    ]
                      .filter(Boolean)
                      .join(', ');

                    return (
                      <div
                        key={audio._id}
                        className="flex flex-col gap-2 border-b pb-2 last:border-b-0"
                      >
                        <div className="flex items-center gap-2">
                          <Avatar className="h-12 w-12">
                            <AvatarImage
                              src={audio?.audioCoverImage?.url}
                              alt="Cover Image"
                            />
                          </Avatar>
                          <div>
                            <h2 className="text-primary text-xs font-bold">
                              {audio?.title}
                            </h2>
                            <p className="text-grayscale-500 text-xs font-medium">
                              {audio?.description}
                            </p>
                            {artistNames && (
                              <p className="text-grayscale-400 text-xs">
                                {artistNames}
                              </p>
                            )}
                          </div>
                        </div>
                        {audioUrl && (
                          <AudioPlayer
                            ref={(el) => setAudioRef(idx, el)}
                            src={audioUrl}
                            onPlay={() => handleAudioPlay(idx)}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
