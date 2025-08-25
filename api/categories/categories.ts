export const categoryQueries = {
  categories: {
    Key: ['categories'],
    endpoint: `/admin/categories`,
  },
  categoryById: (id: string) => ({
    Key: ['category', id],
    endpoint: `/admin/categories/${id}`,
  }),
  deleteCategory: (id: string) => ({
    Key: ['category', id],
    endpoint: `/admin/categories/soft/${id}`,
  }),
};
