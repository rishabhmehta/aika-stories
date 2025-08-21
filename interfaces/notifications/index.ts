export interface NotificationsParams {
  search?: string;
  page?: number;
  limit?: number;
  type?: NotificationType;
  deliveryType?: DeliveryType;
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
  date: string; // ISO string
  time: string; // "HH:mm"
}

export interface CustomFrequency {
  customFrequency?: string;
  customTime?: string;
}

export interface NotificationFormPayload {
  title: string;
  body?: string;
  sentTo: SentTo;
  type: NotificationType;
  deliveryType: DeliveryType;
  scheduleDate?: string;
  scheduleTime?: ScheduleTime | null;
  frequency: Frequency;
  customFrequency?: CustomFrequency | null;
  repeatUnit?: 'day' | 'week' | 'month' | 'year';
  repeatOn?: string[];
  repeatEnd?: RepeatEnd | null;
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
  scheduleTime?: ScheduleTime | null;
  frequency?: Frequency;
  customFrequency?: CustomFrequency | null;
  repeatOn?: string[];
  repeatEnd?: RepeatEnd | null;
  repeatOnDate?: string | null;
  repeatAfter?: number | null;
  repeatCount?: number;
  isDeleted?: boolean;
  deletedAt?: string | null;
  addedBy?: string;
  updatedBy?: string;
  deletedBy?: string;
  __v?: number;
}

export interface FrequencyConfig {
  type: 'once' | 'daily' | 'weekly' | 'monthly' | 'custom';
  interval?: number;
  repeatUnit?: 'day' | 'week' | 'month' | 'year';
  repeatOn?: string[];
  repeatOnDate?: string | null;
  endDate?: Date | null;
  endType?: 'never' | 'on' | 'after';
  repeatEnd?: RepeatEnd | null;
  occurrences?: number;
  repeatAfter?: number | null;
  customFrequency?: CustomFrequency | null;
}
