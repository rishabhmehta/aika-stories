'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
import AudiobookForm from '../_components/audiobook-form';
import { getContentById } from '@/api/content';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AddNewAudiobookRequest } from '@/interfaces/content';
import { toast } from '@/components/ui/toast';
import useUpdateContent from '../_hooks/use-update-audiobook';
import useDeleteContent from '../_hooks/use-delete-audiobook';

const Page = () => {
  const params = useSearchParams();
  const router = useRouter();
  const contentId = params.get('id') as string;

  const { data: contentData, isLoading } = useQuery({
    queryKey: ['content', contentId],
    queryFn: () => getContentById(contentId),
    enabled: !!contentId,
    refetchOnWindowFocus: false,
  });

  const content = contentData?.data || undefined;

  const queryClient = useQueryClient();

  const { mutate: editContent } = useUpdateContent({
    contentId,
    onSuccess: () => {
      toast.success('Audiobook updated successfully');
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to update audiobook');
    },
  });

  const onFormSubmit = (data: Partial<AddNewAudiobookRequest>) => {
    editContent(data);
  };

  const { deleteContent } = useDeleteContent({
    contentId,
    onSuccess: () => {
      toast.success('Deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['contents'] });
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to delete');
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <AudiobookForm
      onFormSubmit={onFormSubmit}
      deleteContent={deleteContent}
      defaultValues={content}
      mode="edit"
    />
  );
};

export default Page;
