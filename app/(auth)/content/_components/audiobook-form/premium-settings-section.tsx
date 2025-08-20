'use client';

import FieldContainer from '@/components/common/field-container';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { RegisteredField } from '@/contexts/form-context';

type Mode = 'edit' | 'add' | 'view';

type PremiumSettingsSectionProps = {
  premium: RegisteredField<boolean | undefined>;
  mode: Mode;
};

export function PremiumSettingsSection({
  premium,
  mode,
}: PremiumSettingsSectionProps) {
  return (
    <FieldContainer title="Premium Settings">
      <div className="flex items-center justify-between gap-4 rounded-md border p-4">
        <Label className="text-foreground text-base font-semibold">
          Mark this content as paid
        </Label>
        <Switch
          checked={!!premium.value}
          onCheckedChange={(checked) => premium.onChange(checked)}
          onBlur={premium.onBlur}
          disabled={mode === 'view'}
        />
      </div>
    </FieldContainer>
  );
}

export default PremiumSettingsSection;
