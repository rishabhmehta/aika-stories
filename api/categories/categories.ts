export const categoryQueries = {
  categories: {
    Key: 'categories',
    endpoint: `/admin/categories`,
  },
  categoryById: (id: string) => ({
    Key: 'category',
    endpoint: `/admin/categories/${id}`,
  }),
  deleteCategory: (id: string, soft: boolean) => ({
    Key: 'category',
    endpoint: soft
      ? `/admin/categories/soft/${id}`
      : `/admin/categories/hard/${id}`,
  }),
};
