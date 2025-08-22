export const fileQueries = {
  upload: {
    Key: 'files',
    endpoint: `/admin/files/upload`,
  },
  signedUrl: {
    Key: 'files',
    endpoint: `/admin/files/signed-url`,
  },
  fileById: (id: string) => ({
    Key: 'files',
    endpoint: `/admin/files/${id}`,
  }),
};
