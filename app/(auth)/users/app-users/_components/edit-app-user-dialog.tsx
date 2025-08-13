'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AppUserForm } from './app-user-form';
import { AppUser, UpdateAppUserRequest } from '@/interfaces/users';

type EditAppUserDialogProps = {
  userData: { data: AppUser };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFormSubmit?: (data: UpdateAppUserRequest) => void;
};

const EditAppUserDialog = ({
  userData,
  open,
  onOpenChange,
  onFormSubmit,
}: EditAppUserDialogProps) => {
  const handleFormSubmit = (data: UpdateAppUserRequest) => {
    onFormSubmit?.(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="border-b-accent -mt-2 w-full border-b-1 pb-4">
          <DialogTitle className="text-primary text-base font-bold">
            Edit User
          </DialogTitle>
        </DialogHeader>

        <AppUserForm
          mode={'edit'}
          user={userData?.data}
          onFormSubmit={handleFormSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EditAppUserDialog;
