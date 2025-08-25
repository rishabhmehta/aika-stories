export const artistQueries = {
  artist: {
    Key: ['artists'],
    endpoint: `/admin/artists`,
  },
  artistById: (id: string) => ({
    Key: ['artist', id],
    endpoint: `/admin/artists/${id}`,
  }),
  deleteArtist: (id: string) => ({
    Key: ['artist', id],
    endpoint: `/admin/artists/soft/${id}`,
  }),
};
