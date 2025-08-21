import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format, startOfDay } from 'date-fns';
import { CalendarIcon, Settings } from 'lucide-react';
import { DAYS_OF_WEEK } from '@/constants';
import { FrequencyConfig } from '@/interfaces/notifications';

export function FrequencyField({
  value,
  onChange,
  onCustomFrequencyClick,
  error,
}: {
  value: FrequencyConfig;
  onChange: (config: FrequencyConfig) => void;
  onCustomFrequencyClick: () => void;
  error?: string;
}) {
  const frequencyOptions = [
    { value: 'once', label: 'Once' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Once a Week' },
    { value: 'monthly', label: 'Once a Month' },
    { value: 'custom', label: 'Custom...' },
  ];

  const handleFrequencyChange = (newType: string) => {
    if (newType === 'custom') {
      onCustomFrequencyClick();
    } else {
      onChange({
        type: newType as FrequencyConfig['type'],
        interval: 1,
        repeatUnit:
          newType === 'weekly'
            ? 'week'
            : newType === 'monthly'
              ? 'month'
              : 'day',
        repeatOn: [],
        repeatOnDate: null,
        repeatEnd: null,
        occurrences: 1,
        customFrequency: {
          customFrequency: '',
        },
      });
    }
  };

  const today = startOfDay(new Date());
  const selectedMonthlyDate = value.repeatOnDate
    ? new Date(value.repeatOnDate)
    : null;

  return (
    <div className="space-y-2">
      <Select
        value={value.type === 'custom' ? 'custom' : value.type}
        onChange={handleFrequencyChange}
        className="w-full"
        options={frequencyOptions}
      />

      {value.type === 'weekly' && (
        <div className="mt-2 space-y-2">
          <Label className="text-sm font-medium">Repeat on</Label>
          <div className="flex justify-between">
            {DAYS_OF_WEEK.map((day) => {
              const active = value.repeatOn?.[0] === day.value;
              return (
                <button
                  key={day.value}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      repeatOn: [day.value],
                    })
                  }
                  className={cn(
                    'h-8 w-8 rounded-full border text-sm font-medium transition-colors',
                    active
                      ? 'border-black/50 bg-black text-white hover:bg-gray-800'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:bg-gray-50',
                  )}
                  aria-pressed={active}
                  aria-label={`Select repeat on ${day.fullLabel}`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {value.type === 'monthly' && (
        <div className="mt-2 space-y-2">
          <Label className="text-sm font-medium">Repeat on Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedMonthlyDate
                  ? format(selectedMonthlyDate, 'PPP')
                  : 'Select date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedMonthlyDate ?? undefined}
                onSelect={(date) => {
                  if (!date) return;
                  if (startOfDay(date) < today) return;
                  onChange({
                    ...value,
                    repeatOnDate: date.toISOString(),
                    repeatOn: [],
                  });
                }}
                disabled={(date) => startOfDay(date) < today}
              />
            </PopoverContent>
          </Popover>
        </div>
      )}

      {value.type === 'custom' && (
        <div className="mt-2 rounded-md border bg-gray-50 p-3">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Custom frequency:
              </p>
              <div className="mt-1 text-xs text-gray-600">
                {value.customFrequency?.customFrequency && (
                  <p className="mb-1">
                    {value.customFrequency.customFrequency}
                  </p>
                )}
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onCustomFrequencyClick}
              className="ml-2 flex-shrink-0"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
