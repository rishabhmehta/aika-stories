'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AdminUserForm } from './admin-user-form';
import { AdminUser } from '@/interfaces/users';

type ViewAdminUserDialogProps = {
  userData: { data: AdminUser };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ViewAdminUserDialog = ({
  userData,
  open,
  onOpenChange,
}: ViewAdminUserDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="border-b-accent -mt-2 w-full border-b-1 pb-4">
          <DialogTitle className="text-primary text-base font-bold">
            User Details
          </DialogTitle>
        </DialogHeader>

        <AdminUserForm
          mode={'view'}
          user={userData?.data}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ViewAdminUserDialog;
