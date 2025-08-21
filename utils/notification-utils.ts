export const formatSentTo = (sentTo: string) => {
  if (!sentTo) return '';

  //replace underscore with space
  return sentTo
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
};
