export const adminQueries = {
  admin: {
    key: 'admin',
    endpoint: `/admin/user`,
  },
  adminById: (adminId: string) => ({
    key: 'admin',
    endpoint: `/admin/user/${adminId}`,
  }),
};
