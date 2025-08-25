export const notificationsQueries = {
  notifications: {
    Key: ['notifications'],
    endpoint: `/admin/custom-notifications`,
  },
  notificationById: (id: string) => ({
    Key: ['notifications', id],
    endpoint: `/admin/custom-notifications/${id}`,
  }),
};
