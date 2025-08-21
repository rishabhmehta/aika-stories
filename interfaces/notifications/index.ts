export interface NotificationsParams {
  search?: string;
  page?: number;
  limit?: number;
  type?: NotificationType;
  deliveryType?: DeliveryType;
}

export type SentTo =
  | 'ALL_USERS'
  | 'TRIAL_USERS'
  | 'IN_ACTIVE_USERS'
  | 'FREE_USERS'
  | 'PAID_USERS';

export type NotificationType =
  | 'PROMOTIONAL'
  | 'REMINDER'
  | 'NEW_CONTENT_ALERT'
  | 'SUBSCRIPTION_ALERT';

export type DeliveryType = 'IMMEDIATE' | 'SCHEDULED';

export type Frequency = 'ONCE' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';

export type RepeatEnd = 'NEVER' | 'AFTER' | 'ON_DATE';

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
  repeatUnit?: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR';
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
  type: 'ONCE' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'CUSTOM';
  interval?: number;
  repeatUnit?: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR';
  repeatOn?: string[];
  repeatOnDate?: string | null;
  endDate?: Date | null;
  endType?: 'NEVER' | 'ON' | 'AFTER';
  repeatEnd?: RepeatEnd | null;
  occurrences?: number;
  repeatAfter?: number | null;
  customFrequency?: CustomFrequency | null;
}
