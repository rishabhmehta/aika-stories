'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AdminUserForm } from './admin-user-form';
import { UpdateAdminUserRequest } from '@/interfaces/users';

type AddAdminUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFormSubmit?: (data: UpdateAdminUserRequest) => void;
};

const AddAdminUserDialog = ({
  open,
  onOpenChange,
  onFormSubmit,
}: AddAdminUserDialogProps) => {
  const handleFormSubmit = (data: UpdateAdminUserRequest) => {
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

        <AdminUserForm
          mode={'add'}
          onFormSubmit={handleFormSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddAdminUserDialog;
