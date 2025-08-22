export const adminQueries = {
  admin: {
    key: 'admin',
    endpoint: `/admin`,
  },
  adminById: (adminId: string) => ({
    key: 'admin',
    endpoint: `/admin/${adminId}`,
  }),
};
