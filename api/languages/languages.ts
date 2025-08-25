export const languageQueries = {
  language: {
    Key: ['languages'],
    endpoint: `/admin/language`,
  },
  languageById: (id: string) => ({
    Key: ['language', id],
    endpoint: `/admin/language/${id}`,
  }),
};
