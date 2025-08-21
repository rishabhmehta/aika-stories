'use client';

import { useEffect, useState } from 'react';
import { format, startOfDay } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import TopBar from '@/components/common/top-bar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { BreadcrumbNav } from '@/components/breadcrumb-nav';
import { FieldGroup } from '@/app/(auth)/profile/_components/field-group';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useCreateForm } from '@/contexts/form-context';
import { cn } from '@/lib/utils';
import {
  NotificationFormPayload,
  NotificationType,
  SentTo,
  DeliveryType,
  Frequency,
  FrequencyConfig,
  RepeatEnd,
} from '@/interfaces/notifications';
import { FrequencyField } from './notification-frequency';
import { NotificationPreview } from './notification-preview';
import { CustomFrequencyModal } from './custom-frequency';
import { notificationTypeOptions, targetAudienceOptions } from '@/constants';

type Period = 'AM' | 'PM';

export function AddNotificationFormPage({
  defaultValues = {},
  mode = 'add',
  onFormSubmit,
  isSubmitting,
}: {
  defaultValues?: Partial<NotificationFormPayload>;
  mode?: 'add' | 'edit';
  onFormSubmit: (data: NotificationFormPayload) => void;
  isSubmitting: boolean;
}) {
  const { register, handleSubmit } = useCreateForm();
  const isEditMode = mode === 'edit';

  const [isCustomFrequencyModalOpen, setIsCustomFrequencyModalOpen] =
    useState(false);

  const notificationTitle = register({
    name: 'title',
    initialValue: defaultValues.title ?? '',
    required: true,
    validate: (v: string) => {
      if (!v?.trim()) return 'Notification title is required';
      if (v.length > 100)
        return 'Notification Title must be less than 100 characters';
      return undefined;
    },
  });

  const descriptionField = register({
    name: 'description',
    initialValue: defaultValues.body ?? '',
    validate: (v: string) => {
      if (v && v.length > 500)
        return 'Description must be less than 500 characters';
      return undefined;
    },
    required: true,
  });

  const targetAudience = register<SentTo>({
    name: 'targetAudience',
    initialValue: defaultValues.sentTo ?? 'allUsers',
    required: true,
  });

  const notificationType = register<NotificationType>({
    name: 'notificationType',
    initialValue: defaultValues.type ?? 'reminder',
    required: true,
  });

  const deliveryType = register<DeliveryType>({
    name: 'deliveryType',
    initialValue: defaultValues.deliveryType ?? 'immediate',
    required: true,
  });

  const scheduleDate = register<Date | undefined>({
    name: 'scheduleDate',
    initialValue: defaultValues.scheduleTime
      ? (() => {
          if (
            typeof defaultValues.scheduleTime === 'object' &&
            defaultValues.scheduleTime.date
          ) {
            return new Date(defaultValues.scheduleTime.date);
          }
          return new Date(defaultValues.scheduleTime as unknown as string);
        })()
      : undefined,
    validate: (value) => {
      if (deliveryType.value === 'scheduled' && !value)
        return 'A date is required for scheduled notifications.';
      if (value) {
        const today = startOfDay(new Date());
        if (value < today) return 'Schedule date cannot be in the past.';
      }
      return undefined;
    },
  });

  const schedulePeriod = register<Period>({
    name: 'schedulePeriod',
    initialValue: defaultValues.scheduleTime
      ? (() => {
          if (
            typeof defaultValues.scheduleTime === 'object' &&
            defaultValues.scheduleTime.time
          ) {
            const hour = parseInt(
              defaultValues.scheduleTime.time.split(':')[0],
              10,
            );
            return hour >= 12 ? 'PM' : 'AM';
          }
          const d = new Date(defaultValues.scheduleTime as unknown as string);
          return d.getHours() >= 12 ? 'PM' : 'AM';
        })()
      : 'AM',
  });

  const scheduleTimeHour = register({
    name: 'scheduleTimeHour',
    initialValue: defaultValues.scheduleTime
      ? (() => {
          let hour24: number;
          if (
            typeof defaultValues.scheduleTime === 'object' &&
            defaultValues.scheduleTime.time
          ) {
            hour24 = parseInt(
              defaultValues.scheduleTime.time.split(':')[0],
              10,
            );
          } else {
            hour24 = new Date(
              defaultValues.scheduleTime as unknown as string,
            ).getHours();
          }
          if (hour24 === 0) return '12';
          if (hour24 > 12) return String(hour24 - 12);
          return String(hour24);
        })()
      : '08',
    validate: (value) => {
      if (deliveryType.value === 'scheduled' && !value)
        return 'Hour is required.';
      const hour = parseInt(value, 10);
      if (isNaN(hour) || hour < 1 || hour > 12)
        return 'Hour must be between 1 and 12.';
      return undefined;
    },
  });

  const scheduleTimeMinute = register({
    name: 'scheduleTimeMinute',
    initialValue: defaultValues.scheduleTime
      ? (() => {
          if (
            typeof defaultValues.scheduleTime === 'object' &&
            defaultValues.scheduleTime.time
          ) {
            return defaultValues.scheduleTime.time.split(':')[1] ?? '00';
          }
          const d = new Date(defaultValues.scheduleTime as unknown as string);
          return String(d.getMinutes()).padStart(2, '0');
        })()
      : '00',
    validate: (value) => {
      if (deliveryType.value === 'scheduled' && !value)
        return 'Minute is required.';
      const min = parseInt(value, 10);
      if (isNaN(min) || min < 0 || min > 59)
        return 'Minute must be between 0 and 59.';
      return undefined;
    },
  });

  const frequency = register<FrequencyConfig>({
    name: 'frequency',
    initialValue: defaultValues.frequency
      ? {
          type: defaultValues.frequency as FrequencyConfig['type'],
          interval: 1,
          repeatUnit:
            defaultValues.frequency === 'weekly'
              ? 'week'
              : defaultValues.frequency === 'monthly'
                ? 'month'
                : 'week',
          repeatOn: defaultValues.repeatOn || [],
          repeatOnDate:
            defaultValues.repeatEnd === 'onDate' && defaultValues.repeatOnDate
              ? String(defaultValues.repeatOnDate)
              : null,
          repeatEnd:
            defaultValues.repeatEnd === 'onDate'
              ? 'onDate'
              : defaultValues.repeatEnd === 'never'
                ? null
                : (defaultValues.repeatEnd ?? null),
          occurrences: defaultValues.repeatAfter || 1,
          customFrequency: defaultValues.customFrequency || {
            customFrequency: '',
          },
        }
      : {
          type: 'once',
          interval: 1,
          repeatUnit: 'week',
          repeatOn: [],
          repeatOnDate: null,
          repeatEnd: null,
          occurrences: 1,
          endDate: null,
          customFrequency: {
            customFrequency: '',
          },
        },
  });

  const handleCustomFrequencyOpen = () => {
    setIsCustomFrequencyModalOpen(true);
  };

  const handleCustomFrequencyClose = () => {
    setIsCustomFrequencyModalOpen(false);
  };

  const handleCustomFrequencySave = (config: FrequencyConfig) => {
    frequency.onChange(config);
    setIsCustomFrequencyModalOpen(false);
  };

  useEffect(() => {
    if (!isEditMode && deliveryType.value === 'scheduled') {
      const now = new Date();
      if (!scheduleDate.value) scheduleDate.onChange(now);
      if (!scheduleTimeHour.value) scheduleTimeHour.onChange('08');
      if (!scheduleTimeMinute.value) scheduleTimeMinute.onChange('00');
    }
  }, [
    deliveryType.value,
    isEditMode,
    scheduleDate,
    scheduleTimeHour,
    scheduleTimeMinute,
  ]);

  const transformFrequencyForAPI = (config: FrequencyConfig) => {
    if (
      config.type === 'custom' ||
      ['once', 'daily', 'weekly', 'monthly', 'custom'].includes(config.type)
    ) {
      const repeatUnit = config.repeatUnit || 'week';

      let apiFrequency: Frequency;
      switch (repeatUnit) {
        case 'day':
          apiFrequency = 'daily';
          break;
        case 'week':
          apiFrequency = 'weekly';
          break;
        case 'month':
          apiFrequency = 'monthly';
          break;
        case 'year':
          apiFrequency = 'yearly';
          break;
        default:
          apiFrequency = 'daily';
      }

      let repeatEnd: RepeatEnd | null = null;
      let repeatEndAPI: 'never' | 'after' | 'onDate' = 'never';
      if (config.endType === 'after') {
        repeatEnd = 'after';
        repeatEndAPI = 'after';
      } else if (config.endType === 'on') {
        repeatEnd = 'onDate';
        repeatEndAPI = 'onDate';
      } else {
        repeatEnd = 'never';
        repeatEndAPI = 'never';
      }

      const result = {
        frequency: apiFrequency,
        repeatOn: apiFrequency === 'weekly' ? config.repeatOn || [] : [],
        repeatEnd,
        repeatOnDate:
          apiFrequency === 'monthly' && config.repeatOnDate
            ? config.repeatOnDate
            : null,
        endDate:
          repeatEndAPI === 'onDate' && config.endDate
            ? config.endDate.toISOString()
            : null,
        repeatAfter:
          repeatEndAPI === 'after' ? config.occurrences || null : null,
        customFrequency: config.customFrequency || {
          customFrequency: '',
          customTime: '',
        },
      };

      console.log('Transformed frequency data:', result); // Debug log
      return result;
    }

    return {
      frequency: config.type as Frequency,
      repeatOn: [],
      repeatEnd: null,
      repeatOnDate: null,
      endDate: null,
      repeatAfter: null,
      customFrequency: {
        customFrequency: '',
        customTime: '',
      },
    };
  };

  const onSubmit = (data: Record<string, unknown>) => {
    let scheduleTimeObj: { date: string; time: string } | undefined;

    if (
      data.deliveryType === 'scheduled' &&
      data.scheduleDate &&
      data.scheduleTimeHour &&
      data.scheduleTimeMinute &&
      data.schedulePeriod
    ) {
      const date = data.scheduleDate as Date;
      const dateStr = format(date, 'yyyy-MM-dd');

      const hour12 = parseInt(data.scheduleTimeHour as string, 10);
      const minute = String(data.scheduleTimeMinute).padStart(2, '0');
      const period = data.schedulePeriod as Period;

      let hour24 = hour12;
      if (period === 'PM' && hour12 < 12) hour24 += 12;
      if (period === 'AM' && hour12 === 12) hour24 = 0;

      scheduleTimeObj = {
        date: dateStr,
        time: `${String(hour24).padStart(2, '0')}:${minute}`,
      };
    }

    const frequencyData = transformFrequencyForAPI(
      data.frequency as FrequencyConfig,
    );

    const apiPayload: NotificationFormPayload = {
      title: data.title as string,
      body: (data.description as string) ?? '',
      sentTo: data.targetAudience as SentTo,
      type: data.notificationType as NotificationType,
      deliveryType: data.deliveryType as DeliveryType,
      scheduleTime: scheduleTimeObj,
      frequency: frequencyData.frequency,
      customFrequency: frequencyData.customFrequency,
      repeatOn: frequencyData.repeatOn ?? [],
      repeatEnd: frequencyData.repeatEnd,
      repeatOnDate: frequencyData.repeatOnDate,
      repeatAfter: frequencyData.repeatAfter,
    };

    onFormSubmit(apiPayload);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar>
        <BreadcrumbNav />
        <div className="ml-auto flex items-center gap-3">
          <Button
            type="submit"
            form="notification-form"
            disabled={isSubmitting}
            className="rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50 sm:px-6"
          >
            {isSubmitting
              ? isEditMode
                ? 'Updating...'
                : 'Publishing...'
              : isEditMode
                ? 'Update'
                : 'Publish'}
          </Button>
        </div>
      </TopBar>

      <form
        id="notification-form"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-grow flex-col gap-6 p-4 sm:p-6 lg:flex-row"
        noValidate
      >
        <section
          className="w-full space-y-6 lg:w-3/5"
          aria-label="Notification settings"
        >
          <FieldGroup>
            <Label
              htmlFor={notificationTitle.name}
              className="text-sm font-medium"
            >
              Notification Title *
            </Label>
            <Input
              id={notificationTitle.name}
              type="text"
              placeholder="Enter Notification Name"
              name={notificationTitle.name}
              value={notificationTitle.value}
              onChange={(e) => notificationTitle.onChange(e.target.value)}
              onBlur={notificationTitle.onBlur}
              className="mt-1"
              maxLength={100}
              aria-invalid={!!notificationTitle.error}
              aria-describedby={`${notificationTitle.name}-error`}
              required
            />
            {notificationTitle.error && (
              <p
                id={`${notificationTitle.name}-error`}
                className="text-xs text-red-500"
                role="alert"
              >
                {notificationTitle.error}
              </p>
            )}
          </FieldGroup>

          <FieldGroup>
            <Label
              htmlFor={descriptionField.name}
              className="text-sm font-medium"
            >
              Notification Description *
            </Label>
            <Textarea
              id={descriptionField.name}
              placeholder="Enter Notification description"
              name={descriptionField.name}
              value={descriptionField.value}
              onChange={(e) => descriptionField.onChange(e.target.value)}
              onBlur={descriptionField.onBlur}
              className="mt-1 min-h-20"
              maxLength={500}
              aria-invalid={!!descriptionField.error}
              aria-describedby={`${descriptionField.name}-error`}
            />
            {descriptionField.error && (
              <p
                id={`${descriptionField.name}-error`}
                className="text-xs text-red-500"
                role="alert"
              >
                {descriptionField.error}
              </p>
            )}
          </FieldGroup>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FieldGroup>
              <Label
                htmlFor={targetAudience.name}
                className="text-sm font-medium"
              >
                Target Audience
              </Label>
              <Select
                value={targetAudience.value}
                onChange={(v) => targetAudience.onChange(v as SentTo)}
                className="mt-1 w-full"
                options={targetAudienceOptions}
              />
            </FieldGroup>

            <FieldGroup>
              <Label
                htmlFor={notificationType.name}
                className="text-sm font-medium"
              >
                Notification Type
              </Label>
              <Select
                value={notificationType.value}
                onChange={(v) =>
                  notificationType.onChange(v as NotificationType)
                }
                className="mt-1 w-full"
                options={notificationTypeOptions}
              />
            </FieldGroup>
          </div>

          <FieldGroup>
            <Label className="text-sm font-medium">Delivery Type</Label>
            <div className="mt-2 flex items-center space-x-6">
              <Label
                htmlFor="delivery-immediate"
                className="flex cursor-pointer items-center"
              >
                <Input
                  id="delivery-immediate"
                  type="radio"
                  name={deliveryType.name}
                  value="immediate"
                  checked={deliveryType.value === 'immediate'}
                  onChange={(e) =>
                    deliveryType.onChange(e.target.value as DeliveryType)
                  }
                  className="h-4 w-4 border-gray-300 text-black focus:ring-black"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Send Immediately
                </span>
              </Label>

              <Label
                htmlFor="delivery-scheduled"
                className="flex cursor-pointer items-center"
              >
                <Input
                  id="delivery-scheduled"
                  type="radio"
                  name={deliveryType.name}
                  value="scheduled"
                  checked={deliveryType.value === 'scheduled'}
                  onChange={(e) =>
                    deliveryType.onChange(e.target.value as DeliveryType)
                  }
                  className="h-4 w-4 border-gray-300 text-black focus:ring-black"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Schedule Notification
                </span>
              </Label>
            </div>
          </FieldGroup>

          {deliveryType.value === 'scheduled' && (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FieldGroup>
                  <Label
                    className="text-sm font-medium"
                    htmlFor={scheduleDate.name}
                  >
                    Pick a Date *
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'mt-1 w-full justify-start text-left font-normal',
                          !scheduleDate.value && 'text-muted-foreground',
                        )}
                        type="button"
                        aria-describedby={`${scheduleDate.name}-error`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {scheduleDate.value instanceof Date &&
                        !isNaN(scheduleDate.value.getTime())
                          ? format(scheduleDate.value, 'PPP')
                          : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={scheduleDate.value}
                        onSelect={scheduleDate.onChange}
                        disabled={(date) =>
                          startOfDay(date) < startOfDay(new Date())
                        }
                      />
                    </PopoverContent>
                  </Popover>
                  {scheduleDate.error && (
                    <p
                      id={`${scheduleDate.name}-error`}
                      className="mt-1 text-xs text-red-500"
                      role="alert"
                    >
                      {scheduleDate.error}
                    </p>
                  )}
                </FieldGroup>

                <FieldGroup>
                  <Label className="text-sm font-medium">Pick a Time *</Label>
                  <div
                    className="mt-1 flex items-center gap-2"
                    aria-describedby={`${scheduleTimeHour.name}-error ${scheduleTimeMinute.name}-error`}
                  >
                    <Input
                      type="number"
                      inputMode="numeric"
                      className="w-16 text-center"
                      name={scheduleTimeHour.name}
                      value={scheduleTimeHour.value}
                      min={1}
                      max={12}
                      placeholder="HH"
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '');
                        let h = parseInt(v, 10);
                        if (isNaN(h) || h < 1) h = 1;
                        if (h > 12) h = 12;
                        scheduleTimeHour.onChange(String(h));
                      }}
                      onBlur={scheduleTimeHour.onBlur}
                      aria-invalid={!!scheduleTimeHour.error}
                    />
                    <span className="font-bold text-gray-500">:</span>
                    <Input
                      type="number"
                      inputMode="numeric"
                      className="w-16 text-center"
                      name={scheduleTimeMinute.name}
                      value={scheduleTimeMinute.value}
                      min={0}
                      max={59}
                      placeholder="MM"
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '');
                        let m = parseInt(v, 10);
                        if (isNaN(m) || m < 0) m = 0;
                        if (m > 59) m = 59;
                        scheduleTimeMinute.onChange(String(m).padStart(2, '0'));
                      }}
                      onBlur={scheduleTimeMinute.onBlur}
                      aria-invalid={!!scheduleTimeMinute.error}
                    />
                    <span className="font-bold text-gray-500">:</span>

                    {/* AM/PM Toggle */}
                    <div
                      aria-label="Select AM or PM"
                      role="radiogroup"
                      className="flex w-28 rounded-md border bg-gray-100 p-0.5"
                    >
                      {(['AM', 'PM'] as Period[]).map((period) => (
                        <Button
                          key={period}
                          type="button"
                          variant="ghost"
                          onClick={() => schedulePeriod.onChange(period)}
                          className={cn(
                            'flex-auto rounded-sm px-4 py-1 text-xs font-semibold',
                            schedulePeriod.value === period
                              ? 'bg-white text-black shadow-sm'
                              : 'bg-transparent text-gray-500',
                          )}
                          aria-checked={schedulePeriod.value === period}
                          role="radio"
                        >
                          {period}
                        </Button>
                      ))}
                    </div>
                  </div>
                  {(scheduleTimeHour.error || scheduleTimeMinute.error) && (
                    <>
                      {scheduleTimeHour.error && (
                        <p
                          id={`${scheduleTimeHour.name}-error`}
                          className="mt-1 text-xs text-red-500"
                          role="alert"
                        >
                          {scheduleTimeHour.error}
                        </p>
                      )}
                      {scheduleTimeMinute.error && (
                        <p
                          id={`${scheduleTimeMinute.name}-error`}
                          className="mt-1 text-xs text-red-500"
                          role="alert"
                        >
                          {scheduleTimeMinute.error}
                        </p>
                      )}
                    </>
                  )}
                </FieldGroup>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FieldGroup>
                  <Label className="text-sm font-medium">Frequency</Label>
                  <FrequencyField
                    value={frequency.value}
                    onChange={frequency.onChange}
                    onCustomFrequencyClick={handleCustomFrequencyOpen}
                    error={frequency.error}
                  />
                </FieldGroup>
              </div>
            </>
          )}
        </section>

        <aside
          className="w-full rounded-lg bg-gray-100 p-4 sm:p-6 lg:w-2/5"
          aria-label="Notification preview"
        >
          <NotificationPreview
            title={notificationTitle.value}
            description={descriptionField.value}
            notificationType={
              notificationTypeOptions.find(
                (o) => o.value === notificationType.value,
              )?.label
            }
            targetAudience={
              targetAudienceOptions.find(
                (o) => o.value === targetAudience.value,
              )?.label
            }
            isEditMode={isEditMode}
            defaultValues={defaultValues}
          />
        </aside>
      </form>

      <CustomFrequencyModal
        isOpen={isCustomFrequencyModalOpen}
        onClose={handleCustomFrequencyClose}
        onSave={handleCustomFrequencySave}
        initialConfig={
          frequency.value.type === 'custom' ? frequency.value : undefined
        }
      />
    </div>
  );
}
