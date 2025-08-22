export const authQueries = {
  login: {
    Key: 'login',
    endpoint: `/auth/login/admin`,
  },

  refreshToken: {
    Key: 'refresh-token',
    endpoint: `/auth/refresh-token`,
  },

  logout: {
    Key: 'logout',
    endpoint: `/auth/logout`,
  },

  getProfileById: (userId: string) => ({
    Key: 'fetch-profile',
    endpoint: `/auth/profile/${userId}`,
  }),
};
