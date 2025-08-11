export const formatName = (fieldName: string): string => {
  const withSpaces = fieldName.replace(/([A-Z])/g, ' $1');

  return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1);
};
