'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AdminUserForm } from './admin-user-form';
import { Admin, AdminUpdateRequest } from '@/interfaces/admin';
import { useUpdateAdmin } from '@/hooks/mutations/use-admins';
import { toast } from '@/components/ui/toast';

type EditAdminUserDialogProps = {
  userData: { data: Admin };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const EditAdminUserDialog = ({
  userData,
  open,
  onOpenChange,
}: EditAdminUserDialogProps) => {
  const updateAdminMutation = useUpdateAdmin(userData.data._id, {
    onSuccess: () => {
      onOpenChange(false);
      toast.success('Admin user updated successfully');
    },
  });

  const handleFormSubmit = (data: AdminUpdateRequest) => {
    updateAdminMutation.mutate(data);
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
