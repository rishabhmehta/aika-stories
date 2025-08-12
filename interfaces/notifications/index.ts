export interface NotificationsParams {
  search?: string;
  page?: number;
  limit?: number;
  type?: string;
  deliveryType?: string;
}

export type SentTo =
  | 'allUsers'
  | 'trialUsers'
  | 'inActiveUsers'
  | 'freeUsers'
  | 'paidUsers';

export type NotificationType =
  | 'promotional'
  | 'reminder'
  | 'newContentAlert'
  | 'subscriptionAlert';

export type DeliveryType = 'immediate' | 'scheduled';

export type Frequency = 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export type RepeatEnd = 'never' | 'after' | 'onDate';
export interface ScheduleTime {
  date: string;
  time: string;
}

export interface NotificationFormPayload {
  title: string;
  body?: string;
  sentTo: SentTo;
  type: NotificationType;
  deliveryType: DeliveryType;
  scheduleDate?: string;
  scheduleTime?: ScheduleTime;
  frequency: Frequency;
  customFrequency: {
    customFrequency?: string;
  };
  repeatUnit?: 'day' | 'week' | 'month' | 'year';
  repeatOn?: string[];
  repeatEnd?: string | null;
  repeatOnDate?: string | null;
  repeatAfter?: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Notification {
  _id: string;
  title: string;
  body: string;
  sentTo: SentTo;
  type: NotificationType;
  deliveryType: DeliveryType;
  status: number;
  createdAt: string;
  updatedAt: string;
  scheduleTime?: ScheduleTime;
  frequency?: Frequency;
  repeatOn?: string[];
  repeatEnd?: string | null;
  repeatOnDate?: string | null;
  repeatAfter?: number | null;
}

export interface FrequencyConfig {
  type: 'once' | 'daily' | 'weekly' | 'monthly' | 'custom';
  interval?: number;
  repeatUnit?: 'day' | 'week' | 'month' | 'year';
  repeatOn?: string[];
  repeatOnDate?: string | null;
  endDate?: Date | null;
  endType?: 'never' | 'on' | 'after';
  repeatEnd?: string | null;
  occurrences?: number;
  repeatAfter?: number | null;
  customFrequency?: {
    customFrequency?: string;
  };
}
