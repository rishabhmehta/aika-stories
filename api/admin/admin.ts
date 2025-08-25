export const adminQueries = {
  admin: {
    key: ['admins'],
    endpoint: `/admin/user`,
  },
  adminById: (adminId: string) => ({
    key: ['admin', adminId],
    endpoint: `/admin/user/${adminId}`,
  }),
};
