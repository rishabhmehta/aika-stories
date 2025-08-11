export const formatSentTo = (sentTo: string) => {
  if (!sentTo) return '';
  return sentTo
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
};
