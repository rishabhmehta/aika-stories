export const artistQueries = {
  artist: {
    Key: 'artist',
    endpoint: `/admin/artists`,
  },
  artistById: (id: string) => ({
    Key: 'artist',
    endpoint: `/admin/artists/${id}`,
  }),
  deleteArtist: (id: string, soft: boolean) => ({
    Key: 'artist',
    endpoint: soft ? `/admin/artists/soft/${id}` : `/admin/artists/hard/${id}`,
  }),
};
