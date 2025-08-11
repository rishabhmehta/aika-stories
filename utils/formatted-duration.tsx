export function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '';

  // Input is already in seconds, no need to divide by 1000
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  const parts = [];
  if (hours > 0) parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
  if (minutes > 0) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
  if (remainingSeconds > 0 || parts.length === 0)
    parts.push(`${remainingSeconds} sec${remainingSeconds !== 1 ? 's' : ''}`);

  return parts.join(' ');
}
