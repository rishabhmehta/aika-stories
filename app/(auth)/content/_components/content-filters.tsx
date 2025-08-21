import { Select } from '@/components/ui/select';
import type { LucideIcon } from 'lucide-react';

export type FilterValue = string | number | boolean;

interface ContentFiltersProps {
  filters: {
    id: string;
    icon: LucideIcon;
    placeholder: string;
    options: {
      label: string;
      value: string | number | boolean;
    }[];
  }[];
  selectedFilters: Record<string, FilterValue>;
  updateFilter: (id: string, value: FilterValue) => void;
}

const ContentFilters = ({
  filters,
  selectedFilters,
  updateFilter,
}: ContentFiltersProps) => {
  return (
    <section className="flex flex-col justify-between gap-2 px-4 sm:flex-row sm:items-center sm:justify-start">
      {filters.map((filter) => (
        <Select
          key={filter.id}
          icon={filter.icon}
          value={selectedFilters[filter.id] as string}
          placeholder={filter.placeholder}
          onChange={(value) => updateFilter(filter.id, value)}
          options={filter.options as { label: string; value: string }[]}
        />
      ))}
    </section>
  );
};

export default ContentFilters;
