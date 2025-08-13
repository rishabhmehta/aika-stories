'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import {
  AppUser,
  CreateAppUserRequest,
  UpdateAppUserRequest,
} from '@/interfaces/users';

type AppUserFormProps = {
  mode: 'add' | 'view' | 'edit';
  user?: AppUser | undefined;
  onFormSubmit?: (data: CreateAppUserRequest | UpdateAppUserRequest) => void;
  onCancel?: () => void;
};

export function AppUserForm({
  mode,
  user,
  onFormSubmit,
  onCancel,
}: AppUserFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    status: '',
    planType: '',
  });

  useEffect(() => {
    if ((mode === 'view' || mode === 'edit') && user) {
      setFormData({
        name: user.name,
        email: user.email,
        status: user.status,
        planType: user.planType || '',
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
        status: formData.status,
        planType: formData.planType,
      } as CreateAppUserRequest);
    }
    if (mode === 'edit') {
      onFormSubmit?.({
        name: formData.name,
        email: formData.email,
        status: formData.status,
        planType: formData.planType,
      } as UpdateAppUserRequest);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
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
        <Label htmlFor="status">Status</Label>
        <Select
          options={[
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
            { label: 'Suspended', value: 'suspended' },
          ]}
          value={formData.status}
          onChange={(value) => handleSelectChange('status', value)}
          placeholder="Select status"
          disabled={mode === 'view'}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="planType">Plan Type</Label>
        <Select
          options={[
            { label: 'Basic', value: 'Basic' },
            { label: 'Premium', value: 'Premium' },
            { label: 'Enterprise', value: 'Enterprise' },
          ]}
          value={formData.planType}
          onChange={(value) => handleSelectChange('planType', value)}
          placeholder="Select plan type"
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
