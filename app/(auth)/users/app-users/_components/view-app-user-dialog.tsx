'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AppUserForm } from './app-user-form';
import { AppUser } from '@/interfaces/users';

type ViewAppUserDialogProps = {
  userData: { data: AppUser };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ViewAppUserDialog = ({
  userData,
  open,
  onOpenChange,
}: ViewAppUserDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="border-b-accent -mt-2 w-full border-b-1 pb-4">
          <DialogTitle className="text-primary text-base font-bold">
            User Details
          </DialogTitle>
        </DialogHeader>

        <AppUserForm
          mode={'view'}
          user={userData?.data}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ViewAppUserDialog;
