'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import { AdminUserForm } from './admin-user-form';
import { adminQueries } from '@/api/admin/admin';
import { createAdmin } from '@/api/admin';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AdminCreateRequest } from '@/interfaces/admin';
import { toast } from '@/components/ui/toast';

type AddAdminUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const AddAdminUserDialog = ({
  open,
  onOpenChange,
}: AddAdminUserDialogProps) => {
  const queryClient = useQueryClient();

  const addAdminMutation = useMutation({
    mutationFn: (data: AdminCreateRequest) => createAdmin(data),
    onSuccess: () => {
      onOpenChange(false);
      queryClient.invalidateQueries({ queryKey: [adminQueries.admin.key] });
      toast.success('Admin user created successfully');
    },
  });
  const handleFormSubmit = (data: AdminCreateRequest) => {
    addAdminMutation.mutate(data);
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
