'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import {
  AdminUser,
  CreateAdminUserRequest,
  UpdateAdminUserRequest,
} from '@/interfaces/users';

type AdminUserFormProps = {
  mode: 'add' | 'view' | 'edit';
  user?: AdminUser | undefined;
  onFormSubmit?: (
    data: CreateAdminUserRequest | UpdateAdminUserRequest,
  ) => void;
  onCancel?: () => void;
};

export function AdminUserForm({
  mode,
  user,
  onFormSubmit,
  onCancel,
}: AdminUserFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
  });

  useEffect(() => {
    if ((mode === 'view' || mode === 'edit') && user) {
      setFormData({
        name: user.name,
        email: user.email,
        phoneNumber: user.phone,
      });
    }
  }, [mode, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'view') return;
    if (mode === 'add') {
      onFormSubmit?.({
        name: formData.name,
        email: formData.email,
        phone: formData.phoneNumber,
        password: '12345678', // TODO: Add password field
      } as CreateAdminUserRequest);
    }
    if (mode === 'edit') {
      onFormSubmit?.({
        name: formData.name,
        email: formData.email,
        phone: formData.phoneNumber,
      } as UpdateAdminUserRequest);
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
