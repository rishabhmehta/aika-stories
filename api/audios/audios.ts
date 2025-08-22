export const audioQueries = {
  audio: {
    Key: 'content',
    endpoint: `/admin/audios`,
  },
  audioById: (id: string) => ({
    Key: 'content',
    endpoint: `/admin/audios/${id}`,
  }),
  deleteAudio: (id: string) => ({
    Key: 'content',
    endpoint: `/admin/audios/soft/${id}`,
  }),
};
