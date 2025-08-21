export const DAYS_OF_WEEK = [
  { value: 'sun', label: 'S', fullLabel: 'Sunday' },
  { value: 'mon', label: 'M', fullLabel: 'Monday' },
  { value: 'tue', label: 'T', fullLabel: 'Tuesday' },
  { value: 'wed', label: 'W', fullLabel: 'Wednesday' },
  { value: 'thu', label: 'T', fullLabel: 'Thursday' },
  { value: 'fri', label: 'F', fullLabel: 'Friday' },
  { value: 'sat', label: 'S', fullLabel: 'Saturday' },
];

export const FREQUENCY_UNITS = [
  { value: 'DAY', label: 'day(s)' },
  { value: 'WEEK', label: 'week(s)' },
  { value: 'MONTH', label: 'month(s)' },
];

export const targetAudienceOptions = [
  { value: 'ALL_USERS', label: 'All Users' },
  { value: 'TRIAL_USERS', label: 'Trial Users' },
  { value: 'IN_ACTIVE_USERS', label: 'InActive Users' },
  { value: 'FREE_USERS', label: 'Free Users' },
  { value: 'PAID_USERS', label: 'Paid Users' },
];

export const notificationTypeOptions = [
  { value: 'REMINDER', label: 'Reminder' },
  { value: 'PROMOTIONAL', label: 'Promotional' },
  {
    value: 'NEW_CONTENT_ALERT',
    label: 'New Content Alert',
  },
  {
    value: 'SUBSCRIPTION_ALERT',
    label: 'Subscription Alert',
  },
];

export const typeStyles: Record<string, string> = {
  reminder: 'bg-[#FEEBE7] text-black',
  subscriptionAlert: 'inactive',
  newContentAlert: 'bg-[#F2E7F8] text-black',
  promotional: 'bg-[#DEF7FB] text-black',
};
