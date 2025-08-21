'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { toast } from '@/components/ui/toast';
import { AddCollectionFormPage } from '../_components/collection-form';
import { CreateCollectionPayload } from '@/interfaces/collections';
import { createCollection } from '@/api/collection';
import { collectionsQueries } from '@/api/react-query/collections';

export default function AddCollectionPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: addCollection } = useMutation({
    mutationKey: [collectionsQueries.collections.Key],
    mutationFn: createCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [collectionsQueries.collections.Key],
      });
      toast.success('Collection added successfully');
      router.push('/collections');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to add collection');
    },
  });

  const onFormSubmit = (data: CreateCollectionPayload) => {
    addCollection(data);
  };

  return <AddCollectionFormPage onFormSubmit={onFormSubmit} mode="add" />;
}
