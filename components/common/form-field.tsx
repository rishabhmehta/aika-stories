import { ReactNode } from 'react';
import { Label } from '@/components/ui/label';
import { FieldGroup } from '@/components/common/field-group';

type FormFieldProps = {
  label: string;
  error?: string;
  children: ReactNode;
};

export const FormField = ({ label, error, children }: FormFieldProps) => {
  return (
    <FieldGroup>
      <Label className="text-xs">{label}</Label>
      {children}
      {error && <p className="text-failed text-xs">{error}</p>}
    </FieldGroup>
  );
};
