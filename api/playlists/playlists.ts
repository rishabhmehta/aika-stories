export const playlistQueries = {
  playlists: {
    key: ['playlists'],
    endpoint: '/admin/playlists',
  },

  deletePlaylist: (playlistId: string | number) => ({
    key: ['playlist', playlistId],
    endpoint: `/playlists/soft/${playlistId}`,
  }),

  playlistById: (playlistId: string | number) => ({
    key: ['playlist', playlistId],
    endpoint: `/admin/playlists/${playlistId}`,
  }),
};
