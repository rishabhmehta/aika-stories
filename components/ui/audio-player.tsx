import { forwardRef, useEffect } from 'react';

interface AudioPlayerProps {
  src: string;
  onPlay?: () => void;
}

export const AudioPlayer = forwardRef<HTMLAudioElement, AudioPlayerProps>(
  ({ src, onPlay }, ref) => {
    useEffect(() => {
      const audioElement = ref as React.RefObject<HTMLAudioElement>;

      if (audioElement?.current && onPlay) {
        const handlePlay = () => {
          onPlay();
        };

        audioElement.current.addEventListener('play', handlePlay);

        return () => {
          if (audioElement.current) {
            audioElement.current.removeEventListener('play', handlePlay);
          }
        };
      }
    }, [ref, onPlay]);

    return (
      <div className="bg-muted flex w-full items-center gap-4 rounded-lg px-2 py-1">
        <audio
          ref={ref}
          className="w-full"
          controls
          controlsList="nodownload"
          src={src}
          preload="metadata"
        >
          <track
            kind="captions"
            src="captions.vtt"
            srcLang="en"
            label="English"
          />
          Your browser does not support the audio element.
        </audio>
      </div>
    );
  },
);

AudioPlayer.displayName = 'AudioPlayer';
