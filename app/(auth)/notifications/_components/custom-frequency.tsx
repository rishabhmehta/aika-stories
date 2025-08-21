import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { FREQUENCY_UNITS, DAYS_OF_WEEK } from '@/constants';
import { FrequencyConfig } from '@/interfaces/notifications';
import { cn } from '@/lib/utils';
import { startOfDay, format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Select } from '@/components/ui/select';

const ensureCurrentYear = (date: Date): Date => {
  const currentYear = new Date().getFullYear();
  if (date.getFullYear() < 2020) {
    date.setFullYear(currentYear);
  }
  return date;
};

export function CustomFrequencyModal({
  isOpen,
  onClose,
  onSave,
  initialConfig,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (config: FrequencyConfig) => void;
  initialConfig?: FrequencyConfig;
}) {
  const [config, setConfig] = useState<FrequencyConfig>(
    initialConfig || {
      type: 'CUSTOM',
      interval: 1,
      repeatUnit: 'WEEK',
      repeatOn: [],
      repeatOnDate: null,
      repeatEnd: null,
      endDate: null,
      endType: 'NEVER',
      occurrences: 1,
      customFrequency: {
        customFrequency: '',
      },
    },
  );

  useEffect(() => {
    if (initialConfig) setConfig(initialConfig);
  }, [initialConfig]);

  const getOrdinalSuffix = (num: number) => {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  };

  const handleSave = useCallback(() => {
    const interval = config.interval || 1;
    const unit = config.repeatUnit || 'week';
    const pluralUnit = interval > 1 ? `${unit}s` : unit;

    let frequencyString = `Every ${interval} ${pluralUnit}`;

    if (unit === 'week' && config.repeatOn?.length) {
      frequencyString += ` on ${config.repeatOn.join(', ')}`;
    }

    if (unit === 'MONTH' && config.repeatOnDate) {
      frequencyString += ` on the ${config.repeatOnDate}${getOrdinalSuffix(Number(config.repeatOnDate))}`;
    }

    if (config.endType === 'ON' && config.endDate) {
      frequencyString += ` until ${format(config.endDate, 'MMM dd, yyyy')}`;
    } else if (config.endType === 'AFTER' && config.occurrences) {
      frequencyString += ` for ${config.occurrences} occurrence${config.occurrences > 1 ? 's' : ''}`;
    }

    const finalConfig: FrequencyConfig = {
      ...config,
      repeatAfter: config.endType === 'AFTER' ? config.occurrences : null,
      repeatOnDate: config.repeatUnit === 'MONTH' ? config.repeatOnDate : null,
      repeatOn: config.repeatUnit === 'WEEK' ? config.repeatOn : [],
      customFrequency: {
        customFrequency: frequencyString,
      },
    };

    onSave(finalConfig);
    onClose();
  }, [config, onSave, onClose]);

  const handleRepeatUnitChange = (newUnit: string) => {
    setConfig((prev) => ({
      ...prev,
      repeatUnit: newUnit as FrequencyConfig['repeatUnit'],
      repeatOn: newUnit === 'week' ? prev.repeatOn : [],
      repeatOnDate: newUnit === 'month' ? prev.repeatOnDate || '1' : null,
    }));
  };

  const toggleDayOfWeek = (day: string) => {
    setConfig((prev) => {
      const currentDays = prev.repeatOn || [];
      const updatedDays = currentDays.includes(day)
        ? currentDays.filter((d) => d !== day)
        : [...currentDays, day];
      return { ...prev, repeatOn: updatedDays };
    });
  };

  const handleMonthlyDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = parseInt(e.target.value, 10);
    const validDate = date >= 1 && date <= 31 ? String(date) : null;
    setConfig((prev) => ({ ...prev, repeatOnDate: validDate }));
  };

  const handleEndTypeChange = (value: 'NEVER' | 'ON' | 'AFTER') => {
    setConfig((prev) => ({
      ...prev,
      endType: value,
      ...(value !== 'ON' ? { endDate: null } : {}),
      ...(value !== 'AFTER' ? { occurrences: 1 } : {}),
    }));
  };

  const handleEndDateChange = (date: Date | undefined) => {
    setConfig((prev) => ({
      ...prev,
      endDate: date ? ensureCurrentYear(new Date(date)) : null,
    }));
  };

  const handleOccurrencesChange = (count: number) => {
    setConfig((prev) => ({ ...prev, occurrences: count < 1 ? 1 : count }));
  };

  function handleCancel(
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ): void {
    event.preventDefault();
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Custom recurrence</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Repeat every</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                max={999}
                value={config.interval || 1}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    interval: parseInt(e.target.value, 10) || 1,
                  }))
                }
                className="w-20"
              />
              <Select
                value={config.repeatUnit || 'week'}
                onChange={handleRepeatUnitChange}
                options={FREQUENCY_UNITS}
                className="flex-1"
              />
            </div>
          </div>

          {config.repeatUnit === 'WEEK' && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Repeat on</Label>
              <div className="flex justify-between">
                {DAYS_OF_WEEK.map((day) => (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => toggleDayOfWeek(day.value)}
                    className={cn(
                      'h-8 w-8 rounded-full border text-sm font-medium transition-colors',
                      (config.repeatOn || []).includes(day.value)
                        ? 'bg-black text-white'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300',
                    )}
                    aria-pressed={(config.repeatOn || []).includes(day.value)}
                    aria-label={`Toggle repeat on ${day.fullLabel}`}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
              {config.repeatOn && config.repeatOn.length > 0 && (
                <p className="text-xs text-gray-600">
                  {config.repeatOn.length} day
                  {config.repeatOn.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </div>
          )}

          {config.repeatUnit === 'MONTH' && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Repeat on Date</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  max={31}
                  value={config.repeatOnDate || ''}
                  onChange={handleMonthlyDateChange}
                  placeholder="Day of month (1-31)"
                  className="w-32"
                />
                <span className="text-sm text-gray-600">of each month</span>
              </div>
              <p className="text-xs text-gray-500">
                Enter the day of the month (1-31) to repeat on
              </p>
              {config.repeatOnDate && Number(config.repeatOnDate) > 0 && (
                <p className="text-xs text-green-600">
                  Will repeat on the {config.repeatOnDate}
                  {getOrdinalSuffix(Number(config.repeatOnDate))} of each month
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            <Label className="text-sm font-medium">Ends</Label>
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="endType"
                  value="never"
                  checked={config.endType === 'NEVER'}
                  onChange={() => handleEndTypeChange('NEVER')}
                  className="h-4 w-4"
                />
                <span className="text-sm">Never</span>
              </label>

              <div className="space-y-2">
                <Label className="flex cursor-pointer items-center gap-2">
                  <Input
                    type="radio"
                    name="endType"
                    value="on"
                    checked={config.endType === 'ON'}
                    onChange={() => handleEndTypeChange('ON')}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">On date</span>
                </Label>
                {config.endType === 'ON' && (
                  <div className="ml-6">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {config.endDate
                            ? format(config.endDate, 'MMM dd, yyyy')
                            : 'Select end date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={config.endDate ?? undefined}
                          onSelect={handleEndDateChange}
                          disabled={(date) => date < startOfDay(new Date())}
                        />
                      </PopoverContent>
                    </Popover>
                    {config.endDate && (
                      <p className="mt-1 text-xs text-green-600">
                        Will end on{' '}
                        {format(config.endDate, 'EEEE, MMMM dd, yyyy')}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex cursor-pointer items-center gap-2">
                  <Input
                    type="radio"
                    name="endType"
                    value="after"
                    checked={config.endType === 'AFTER'}
                    onChange={() => handleEndTypeChange('AFTER')}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">After</span>
                </Label>
                {config.endType === 'AFTER' && (
                  <div className="ml-6 flex items-center gap-2">
                    <Input
                      type="number"
                      min={1}
                      max={999}
                      value={config.occurrences ?? 1}
                      onChange={(e) =>
                        handleOccurrencesChange(
                          parseInt(e.target.value, 10) || 1,
                        )
                      }
                      className="w-20"
                    />
                    <span className="text-sm">
                      occurrence{config.occurrences !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-md bg-gray-50 p-3">
            <Label className="text-xs font-medium text-gray-700">
              Preview:
            </Label>
            <p className="mt-1 text-sm text-gray-600">
              Every {config.interval ?? 1} {config.repeatUnit}
              {(config.interval ?? 1) > 1 ? 's' : ''}
              {config.repeatUnit === 'WEEK' &&
              config.repeatOn &&
              config.repeatOn.length > 0
                ? ` on ${config.repeatOn.join(', ')}`
                : ''}
              {config.repeatUnit === 'MONTH' && config.repeatOnDate
                ? ` on the ${config.repeatOnDate}${getOrdinalSuffix(Number(config.repeatOnDate))}`
                : ''}
              {config.endType === 'ON' && config.endDate
                ? ` until ${format(config.endDate, 'MMM dd, yyyy')}`
                : config.endType === 'AFTER' && config.occurrences
                  ? ` for ${config.occurrences} occurrence${config.occurrences > 1 ? 's' : ''}`
                  : ''}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
