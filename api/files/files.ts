export const fileQueries = {
  upload: {
    Key: ['files'],
    endpoint: `/admin/files/upload`,
  },
  signedUrl: {
    Key: ['signed-urls'],
    endpoint: `/admin/files/signed-url`,
  },
  fileById: (id: string) => ({
    Key: ['file', id],
    endpoint: `/admin/files/${id}`,
  }),
};
