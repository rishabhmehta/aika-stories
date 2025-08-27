'use client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { useMemo } from 'react';
import {
  Admin,
  AdminCreateRequest,
  AdminUpdateRequest,
  uniqueRoles,
} from '@/interfaces/admin';
import { USER_TYPE } from '@/interfaces/admin';
import type { UserType } from '@/interfaces/admin';
import { useCreateForm } from '@/contexts/form-context';
import { FormField } from '@/components/common/form-field';

type AdminUserFormProps =
  | {
      mode: 'add';
      onFormSubmit: (data: AdminCreateRequest) => void;
      onCancel?: () => void;
    }
  | {
      mode: 'edit';
      user: Admin;
      onFormSubmit: (data: AdminUpdateRequest) => void;
      onCancel?: () => void;
    }
  | {
      mode: 'view';
      user: Admin;
      onCancel?: () => void;
    };

export function AdminUserForm(props: AdminUserFormProps) {
  const { mode, onCancel } = props;
  const user = 'user' in props && props.user ? props.user : undefined;
  type FormValues = {
    name: string;
    email: string;
    phoneNumber: string;
    userType: UserType;
    password: string;
  };

  const defaultValues: Partial<FormValues> = useMemo(
    () => ({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phoneNumber: user?.phone ?? '',
      userType: user?.userType ?? USER_TYPE.ADMIN,
      password: '',
    }),
    [user],
  );

  const form = useCreateForm<FormValues>(defaultValues);
  const { register, handleSubmit, touched, values } = form;

  const nameField = register<string>({
    name: 'name',
    initialValue: defaultValues.name ?? '',
    required: true,
  });
  const emailField = register<string>({
    name: 'email',
    initialValue: defaultValues.email ?? '',
    required: true,
  });
  const phoneField = register<string>({
    name: 'phoneNumber',
    initialValue: defaultValues.phoneNumber ?? '',
    required: true,
  });
  const userTypeField = register<UserType>({
    name: 'userType',
    initialValue: (defaultValues.userType ?? USER_TYPE.ADMIN) as UserType,
    required: true,
  });
  const passwordField = register<string>({
    name: 'password',
    initialValue: '',
    required: mode === 'add',
  });
  const onSubmit = handleSubmit(() => {
    if (mode === 'view') return;
    if (mode === 'add') {
      const payload: AdminCreateRequest = {
        name: values.name,
        email: values.email,
        phone: values.phoneNumber,
        password: values.password,
        userType: values.userType,
      };
      props.onFormSubmit?.(payload);
      return;
    }
    if (mode === 'edit') {
      const payload: AdminUpdateRequest = {
        name: values.name,
        email: values.email,
        phone: values.phoneNumber,
        userType: values.userType,
      };
      if (touched.password && values.password.trim()) {
        payload.password = values.password;
      }
      props.onFormSubmit?.(payload);
    }
  });

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md space-y-6">
      <FormField label="Name" error={nameField.error}>
        <Input
          id="name"
          name="name"
          value={nameField.value}
          onChange={(e) => nameField.onChange(e.target.value)}
          onBlur={nameField.onBlur}
          placeholder="Enter name"
          disabled={mode === 'view'}
        />
      </FormField>

      <FormField label="Email address" error={emailField.error}>
        <Input
          id="email"
          name="email"
          type="email"
          value={emailField.value}
          onChange={(e) => emailField.onChange(e.target.value)}
          onBlur={emailField.onBlur}
          placeholder="name@example.com"
          disabled={mode === 'view'}
        />
      </FormField>

      <FormField label="Phone number" error={phoneField.error}>
        <Input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          value={phoneField.value}
          onChange={(e) => phoneField.onChange(e.target.value)}
          onBlur={phoneField.onBlur}
          placeholder="Enter phone number"
          disabled={mode === 'view'}
          maxLength={13}
        />
      </FormField>

      {mode !== 'view' && (
        <FormField label="Password" error={passwordField.error}>
          <Input
            id="password"
            name="password"
            type="password"
            value={passwordField.value}
            onChange={(e) => passwordField.onChange(e.target.value)}
            onBlur={passwordField.onBlur}
            placeholder={
              mode === 'edit'
                ? 'Leave blank to keep current password'
                : 'Enter password'
            }
          />
        </FormField>
      )}

      <FormField label="User type" error={userTypeField.error}>
        <Select
          options={uniqueRoles.map((role) => ({ label: role, value: role }))}
          value={userTypeField.value}
          onChange={(v) => userTypeField.onChange(v as UserType)}
          placeholder="Select user type"
          disabled={mode === 'view'}
        />
      </FormField>

      {mode !== 'view' && (
        <div className="flex justify-end gap-4">
          <Button
            variant="outline"
            type="button"
            onClick={onCancel || (() => {})}
          >
            Cancel
          </Button>
          <Button type="submit">{mode === 'add' ? 'Add User' : 'Save'}</Button>
        </div>
      )}
    </form>
  );
}
