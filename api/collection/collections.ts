export const collectionsQueries = {
  collections: {
    Key: ['collections'],
    endpoint: `/admin/collections`,
  },
  collectionById: (id: string) => ({
    Key: ['collection', id],
    endpoint: `/admin/collections/${id}`,
  }),
  deleteCollection: (id: string) => ({
    Key: ['collection', id],
    endpoint: `/admin/collections/soft/${id}`,
  }),
};
