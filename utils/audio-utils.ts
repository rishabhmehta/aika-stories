export const getAudioDuration = (file: File): Promise<number> => {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    const objectUrl = URL.createObjectURL(file);

    audio.addEventListener('loadedmetadata', () => {
      URL.revokeObjectURL(objectUrl);
      resolve(Math.floor(audio.duration));
    });

    audio.addEventListener('error', (error) => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Failed to load audio metadata: ${error}`));
    });

    audio.src = objectUrl;
    audio.load();
  });
};

export const formatDuration = (seconds: number): string => {
  if (!seconds) return '';
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  const parts = [];
  if (hours > 0) parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
  if (minutes > 0) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
  if (remainingSeconds > 0 || parts.length === 0)
    parts.push(`${remainingSeconds} sec${remainingSeconds > 1 ? 's' : ''}`);

  return parts.join(' ');
};
