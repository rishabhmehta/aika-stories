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

interface ComboboxProps<T> {
  options: T[];
  valueKey: keyof T;
  labelKey: keyof T;
  placeholder?: string;
  searchPlaceholder?: string;
  noResultsText?: string;
  className?: string;

  addNewCta?: ReactElement;
  loading?: boolean;
  value?: string | number | null;
  onSelect?: (value: string | number | null, option: T | null) => void;
  disabled?: boolean;
}

export function Combobox<T>({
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
  disabled = false,
}: ComboboxProps<T>) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string | number | null>(
    null,
  );
  const selectedValue = value ?? internalValue;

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
          {selectedValue
            ? (options.find((opt) => opt[valueKey] === selectedValue)?.[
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
                    const value = option[valueKey] as string;
                    return (
                      <CommandItem
                        key={value}
                        className="cursor-pointer"
                        value={value}
                        onSelect={() => {
                          if (disabled) return;
                          const newValue =
                            value === selectedValue ? null : value;
                          setInternalValue(newValue);
                          setOpen(false);
                          onSelect?.(newValue, option);
                        }}
                      >
                        <Check
                          className={cn(
                            'text-primary-500',
                            selectedValue === value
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
