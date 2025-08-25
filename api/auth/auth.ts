export const authQueries = {
  login: {
    Key: ['login'],
    endpoint: `/admin/auth/login`,
  },

  refreshToken: {
    Key: ['refresh-token'],
    endpoint: `/admin/auth/refresh-token`,
  },

  logout: {
    Key: ['logout'],
    endpoint: `/admin/auth/logout`,
  },

  getProfileById: (userId: string) => ({
    Key: ['profile', userId],
    endpoint: `/admin/auth/profile/${userId}`,
  }),
};
