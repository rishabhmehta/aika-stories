import { NotificationType, SentTo } from '@/interfaces/notifications';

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
  { value: 'day', label: 'day(s)' },
  { value: 'week', label: 'week(s)' },
  { value: 'month', label: 'month(s)' },
];

export const targetAudienceOptions = [
  { value: 'allUsers' as SentTo, label: 'All Users' },
  { value: 'trialUsers' as SentTo, label: 'Trial Users' },
  { value: 'inActiveUsers' as SentTo, label: 'InActive Users' },
  { value: 'freeUsers' as SentTo, label: 'Free Users' },
  { value: 'paidUsers' as SentTo, label: 'Paid Users' },
];

export const notificationTypeOptions = [
  { value: 'reminder' as NotificationType, label: 'Reminder' },
  { value: 'promotional' as NotificationType, label: 'Promotional' },
  {
    value: 'newContentAlert' as NotificationType,
    label: 'New Content Alert',
  },
  {
    value: 'subscriptionAlert' as NotificationType,
    label: 'Subscription Alert',
  },
];

export const typeStyles: Record<string, string> = {
  reminder: 'bg-[#FEEBE7] text-black',
  subscriptionAlert: 'inactive',
  newContentAlert: 'bg-[#F2E7F8] text-black',
  promotional: 'bg-[#DEF7FB] text-black',
};
