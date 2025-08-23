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
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateAdmin } from '@/api/admin';
import { adminQueries } from '@/api/admin/admin';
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
  const queryClient = useQueryClient();
  const updateAdminMutation = useMutation({
    mutationFn: (data: AdminUpdateRequest) =>
      updateAdmin(userData.data._id, data),
    onSuccess: () => {
      onOpenChange(false);
      queryClient.invalidateQueries({ queryKey: [adminQueries.admin.key] });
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
