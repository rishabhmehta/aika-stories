'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AdminUserForm } from './admin-user-form';
import { Admin } from '@/interfaces/admin';

type EditAdminUserDialogProps = {
  userData: { data: Admin };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFormSubmit?: (data: unknown) => void;
};

const EditAdminUserDialog = ({
  userData,
  open,
  onOpenChange,
  onFormSubmit,
}: EditAdminUserDialogProps) => {
  const handleFormSubmit = (data: unknown) => {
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
          mode={'edit'}
          user={userData?.data}
          onFormSubmit={handleFormSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EditAdminUserDialog;
