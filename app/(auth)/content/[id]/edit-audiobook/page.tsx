'use client';

import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import AudiobookForm from '../../_components/audiobook-form/index';
import { fetchAudioById } from '@/api/audios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CreateAudioRequest } from '@/interfaces/audios';
import { toast } from '@/components/ui/toast';
import useUpdateContent from '../../_hooks/use-update-audiobook';
import useDeleteContent from '../../_hooks/use-delete-audiobook';
import { audioQueries } from '@/api/audios/audios';

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const contentId = params.id as string;

  const { data: contentData, isLoading } = useQuery({
    queryKey: ['content', contentId],
    queryFn: () => fetchAudioById(contentId),
    enabled: !!contentId,
    refetchOnWindowFocus: false,
  });

  const content = contentData?.data || undefined;

  const queryClient = useQueryClient();

  const { mutateAsync: editContent } = useUpdateContent({
    contentId,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [audioQueries.audio.Key],
      });
      toast.success('Audiobook updated successfully');
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to update audiobook');
    },
  });

  const onFormSubmit = async (data: Partial<CreateAudioRequest>) => {
    await editContent(data);
  };

  const { deleteContent } = useDeleteContent({
    contentId,
    onSuccess: () => {
      toast.success('Deleted successfully');
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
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
