export const playlistQueries = {
  playlists: {
    key: 'playlists',
    endpoint: '/playlists',
  },

  playlistAudio: {
    key: 'playlistAudio',
    endpoint: '/audios',
  },

  addPlaylist: {
    key: 'addPlaylist',
    endpoint: '/playlists',
  },

  updatePlaylist: (playlistId: string | number) => ({
    key: 'updatePlaylist',
    endpoint: `/playlists/${playlistId}/field`,
  }),

  deletePlaylist: (playlistId: string | number) => ({
    key: 'deletePlaylist',
    endpoint: `/playlists/soft/${playlistId}`,
  }),

  updatePlaylistById: (playlistId: string | number) => ({
    key: 'updatePlaylistById',
    endpoint: `/playlists/${playlistId}`,
  }),
  getPlaylistById: (playlistId: string | number) => ({
    key: 'getPlaylistById',
    endpoint: `/playlists/${playlistId}`,
  }),
};
