export const languageQueries = {
  language: {
    Key: 'content',
    endpoint: `/admin/language`,
  },
  languageById: (id: string) => ({
    Key: 'content',
    endpoint: `/admin/language/${id}`,
  }),
};
