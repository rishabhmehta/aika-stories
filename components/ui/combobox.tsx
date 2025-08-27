'use client';

import { ReactElement, useState } from 'react';
import { Check, ChevronsUpDown, Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

// Utility types to constrain keys
type ValueKeyOf<T> = {
  [K in keyof T]: T[K] extends string | number ? K : never;
}[keyof T];
type LabelKeyOf<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

interface ComboboxProps<
  T,
  VK extends ValueKeyOf<T> = ValueKeyOf<T>,
  LK extends LabelKeyOf<T> = LabelKeyOf<T>,
> {
  options: T[];
  valueKey: VK;
  labelKey: LK;
  placeholder?: string;
  searchPlaceholder?: string;
  noResultsText?: string;
  className?: string;

  addNewCta?: ReactElement;
  loading?: boolean;
  // Single-select (backward compatible)
  value?: (T[VK] & (string | number)) | null | Array<T[VK] & (string | number)>;
  onSelect?: (
    value:
      | (T[VK] & (string | number))
      | null
      | Array<T[VK] & (string | number)>,
    option: T | T[] | null,
  ) => void;

  // Multi-select
  multiple?: boolean;
  values?: Array<T[VK] & (string | number)>;
  onChange?: (values: Array<T[VK] & (string | number)>, options: T[]) => void;
  disabled?: boolean;
}

export function Combobox<
  T,
  VK extends ValueKeyOf<T>,
  LK extends LabelKeyOf<T>,
>({
  options,
  valueKey,
  labelKey,
  placeholder = 'Select option...',
  searchPlaceholder = 'Search...',
  noResultsText = 'No options found.',
  className,
  onSelect,
  addNewCta,
  loading = false,
  value,
  multiple = false,
  values,
  onChange,
  disabled = false,
}: ComboboxProps<T, VK, LK>) {
  const [open, setOpen] = useState(false);
  // Internal state for uncontrolled modes
  const [internalValue, setInternalValue] = useState<
    (T[VK] & (string | number)) | null
  >(null);
  const [internalValues, setInternalValues] = useState<string[]>([]);

  // Helpers to normalize ids as strings for comparison with CommandItem props
  type Id = T[VK] & (string | number);
  type Label = T[LK] & string;
  const getId = (opt: T) => opt[valueKey] as Id;
  const getIdStr = (id: string | number | null | undefined) =>
    id === null || id === undefined ? '' : String(id);
  const getLabel = (opt: T) => (opt[labelKey] as Label) ?? '';

  // Determine if we are in multi mode (explicit prop or inferred via array props)
  const isMulti = multiple || Array.isArray(value) || Array.isArray(values);

  // Selected values depending on mode
  const selectedValue = isMulti
    ? ((values ?? (Array.isArray(value) ? value : undefined))?.map(getIdStr) ??
      internalValues)
    : (value ?? internalValue);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            'w-full justify-between rounded-md px-3 py-2',
            className,
          )}
        >
          {isMulti
            ? (() => {
                const selectedIds = selectedValue as string[];
                if (!selectedIds || selectedIds.length === 0)
                  return placeholder;
                const labels = options
                  .filter((opt) => selectedIds.includes(getIdStr(getId(opt))))
                  .map((opt) => getLabel(opt));
                return labels.length > 0 ? labels.join(', ') : placeholder;
              })()
            : selectedValue
              ? (options.find((opt) => getId(opt) === selectedValue)?.[
                  labelKey
                ] as string)
              : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      {/* TODO: Make the width of the popover content the same as the width of the trigger. This is the fundamental difference between the tailwind v4 and tailwind v4. Remember to document it later. Below are the two ways to do it, one part is commented out, because then tailwind theme was customized accordingly. */}
      {/* <PopoverContent className="w-[var(--radix-popover-trigger-width)] bg-white p-0"> */}
      <PopoverContent className="w-radix-popover-trigger-width bg-white p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            {loading ? (
              <div className="grid h-full w-full place-items-center p-2">
                <Loader2 size={20} className="text-primary-500 animate-spin" />
              </div>
            ) : (
              <>
                <CommandEmpty className="py-2 text-sm">
                  <div className="hover:bg-primary-200">
                    {addNewCta && !disabled && addNewCta}
                  </div>
                  <div className="text-center">{noResultsText}</div>
                </CommandEmpty>
                <CommandGroup>
                  <div className="hover:bg-primary-200">
                    {addNewCta && !disabled && addNewCta}
                  </div>
                  {options.map((option) => {
                    const optionId = getId(option);
                    const optionIdStr = getIdStr(optionId);
                    return (
                      <CommandItem
                        key={optionIdStr}
                        className="cursor-pointer"
                        value={optionIdStr}
                        onSelect={() => {
                          if (disabled) return;
                          if (isMulti) {
                            // Toggle selection
                            const current = (selectedValue as string[]) ?? [];
                            const exists = current.includes(optionIdStr);
                            const next = exists
                              ? current.filter((id) => id !== optionIdStr)
                              : [...current, optionIdStr];

                            if (values === undefined && !Array.isArray(value)) {
                              setInternalValues(next);
                            }
                            // Fire multi-select change with original id types
                            const nextOriginal: Array<Id> = next.map((id) => {
                              const match = options.find(
                                (opt) => getIdStr(getId(opt)) === id,
                              );
                              return match
                                ? (getId(match) as Id)
                                : (id as unknown as Id);
                            });
                            const nextOptions = options.filter((opt) =>
                              next.includes(getIdStr(getId(opt))),
                            );
                            onChange?.(nextOriginal, nextOptions);
                            // Back-compat: also call onSelect if provided (with array)
                            onSelect?.(nextOriginal, nextOptions);
                            // Keep popover open for multi-select
                          } else {
                            const currentlySelected =
                              selectedValue as Id | null;
                            const newValue =
                              optionId === currentlySelected ? null : optionId;
                            if (value === undefined) {
                              setInternalValue(newValue);
                            }
                            setOpen(false);
                            onSelect?.(newValue, newValue ? option : null);
                          }
                        }}
                      >
                        <Check
                          className={cn(
                            'text-primary-500',
                            isMulti
                              ? ((selectedValue as string[]) ?? []).includes(
                                  optionIdStr,
                                )
                                ? 'opacity-100'
                                : 'opacity-0'
                              : (selectedValue as Id | null) === optionId
                                ? 'opacity-100'
                                : 'opacity-0',
                          )}
                        />
                        {option[labelKey] as string}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
