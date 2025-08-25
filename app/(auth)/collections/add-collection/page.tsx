'use client';

import { useRouter } from 'next/navigation';

import { toast } from '@/components/ui/toast';
import { AddCollectionFormPage } from '../_components/collection-form';
import { CreateCollectionPayload } from '@/interfaces/collections';
import { useCreateCollection } from '@/hooks/mutations/use-collections';

export default function AddCollectionPage() {
  const router = useRouter();
  const { mutate: addCollection } = useCreateCollection({
    onSuccess: () => {
      toast.success('Collection added successfully');
      router.push('/collections');
    },
    onError: (error: Error) => {
      toast.failed(error.message ?? 'Failed to add collection');
    },
  });

  const onFormSubmit = (data: CreateCollectionPayload) => {
    addCollection(data);
  };

  return <AddCollectionFormPage onFormSubmit={onFormSubmit} mode="add" />;
}
