'use client';

import AudiobookForm from '../_components/audiobook-form/index';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAudio } from '@/api/audios';
import { toast } from '@/components/ui/toast';
import { CreateAudioRequest } from '@/interfaces/audios';
import { useRouter } from 'next/navigation';
import { audioQueries } from '@/api/audios/audios';

export default function Page() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutateAsync: addAudiobook } = useMutation({
    mutationKey: ['audiobook'],
    mutationFn: (data: CreateAudioRequest) => createAudio(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [audioQueries.audio.Key],
      });
      toast.success('Audiobook added successfully');
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to add audiobook');
    },
  });

  const onFormSubmit = async (data: Partial<CreateAudioRequest>) => {
    await addAudiobook(data as CreateAudioRequest);
  };

  return <AudiobookForm onFormSubmit={onFormSubmit} mode="add" />;
}
