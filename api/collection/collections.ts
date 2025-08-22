export const collectionsQueries = {
  collections: {
    Key: 'collections',
    endpoint: `/admin/collections`,
  },
  collectionById: (id: string) => ({
    Key: 'collection',
    endpoint: `/admin/collections/${id}`,
  }),
  deleteCollection: (id: string, soft: boolean) => ({
    Key: 'collection',
    endpoint: soft
      ? `/admin/collections/soft/${id}`
      : `/admin/collections/hard/${id}`,
  }),
};
