export const playlistQueries = {
  playlists: {
    key: 'playlists',
    endpoint: '/admin/playlists',
  },

  deletePlaylist: (playlistId: string | number) => ({
    key: 'playlists',
    endpoint: `/playlists/soft/${playlistId}`,
  }),

  playlistById: (playlistId: string | number) => ({
    key: 'playlists',
    endpoint: `/admin/playlists/${playlistId}`,
  }),
};
