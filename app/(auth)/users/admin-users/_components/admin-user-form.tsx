'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import {
  Admin,
  AdminCreateRequest,
  AdminUpdateRequest,
  uniqueRoles,
} from '@/interfaces/admin';
import { USER_TYPE } from '@/interfaces/admin';
import type { UserType } from '@/interfaces/admin';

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
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phoneNumber: string;
    userType: UserType;
  }>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phoneNumber: user?.phone ?? '',
    userType: user?.userType ?? USER_TYPE.ADMIN,
  });

  useEffect(() => {
    if ((mode === 'view' || mode === 'edit') && user) {
      setFormData({
        name: user.name,
        email: user.email,
        phoneNumber: user.phone,
        userType: user.userType,
      });
    }
  }, [mode, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'view') return;
    if (mode === 'add') {
      props.onFormSubmit?.({
        name: formData.name,
        email: formData.email,
        phone: formData.phoneNumber,
        password: '12345678', // TODO: Add password field
        userType: formData.userType,
      });
    }
    if (mode === 'edit') {
      props.onFormSubmit?.({
        name: formData.name,
        email: formData.email,
        phone: formData.phoneNumber,
        userType: formData.userType,
        // TODO: Add password field
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          required
          disabled={mode === 'view'}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="name@example.com"
          required
          disabled={mode === 'view'}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone number</Label>
        <Input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          value={formData.phoneNumber}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
          disabled={mode === 'view'}
          maxLength={13}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="userType">User type</Label>
        <Select
          options={uniqueRoles.map((role) => ({ label: role, value: role }))}
          value={formData.userType}
          onChange={(v) =>
            setFormData((prev) => ({ ...prev, userType: v as UserType }))
          }
          placeholder="Select user type"
          disabled={mode === 'view'}
        />
      </div>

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
