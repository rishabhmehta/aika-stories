import { useState, useEffect } from 'react';
import { getAudioDuration } from '@/utils/audio-utils';

export const useAudioDurations = (audioFiles: (File | string)[]) => {
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>(
    {},
  );

  useEffect(() => {
    const calculateDurations = async () => {
      const newDurations: Record<string, number> = {};

      for (const file of audioFiles) {
        if (file instanceof File) {
          try {
            const duration = await getAudioDuration(file);
            newDurations[file.name] = duration;
          } catch (error) {
            console.error('Error calculating duration for', file.name, error);
            newDurations[file.name] = 0;
          }
        }
      }

      setAudioDurations(newDurations);
    };

    if (audioFiles.some((file) => file instanceof File)) {
      calculateDurations();
    }
  }, [audioFiles]);

  return audioDurations;
};
