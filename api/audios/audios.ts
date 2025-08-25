export const audioQueries = {
  audio: {
    Key: ['audios'],
    endpoint: `/admin/audios`,
  },
  audioById: (id: string) => ({
    Key: ['audio', id],
    endpoint: `/admin/audios/${id}`,
  }),
  deleteAudio: (id: string) => ({
    Key: ['audio', id],
    endpoint: `/admin/audios/soft/${id}`,
  }),
};
