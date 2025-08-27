export const formatISBN = (input: string) => {
  // Remove non-digits
  const digits = input.replace(/\D/g, '');

  // ISBN-13 grouping example: 978-3-16-148410-0
  const parts = [];
  if (digits.length > 0) parts.push(digits.substring(0, 3)); // Prefix (978/979)
  if (digits.length > 3) parts.push(digits.substring(3, 4)); // Group
  if (digits.length > 4) parts.push(digits.substring(4, 6)); // Publisher
  if (digits.length > 6) parts.push(digits.substring(6, 12)); // Title
  if (digits.length > 12) parts.push(digits.substring(12, 13)); // Check digit

  return parts.join('-');
};
