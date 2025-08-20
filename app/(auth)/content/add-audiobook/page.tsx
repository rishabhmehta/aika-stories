'use client';

import AudiobookForm from '../_components/audiobook-form/index';
import { useMutation } from '@tanstack/react-query';
import { createAudio } from '@/api/audios';
import { toast } from '@/components/ui/toast';
import { CreateAudioRequest } from '@/interfaces/audios';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  const { mutate: addAudiobook } = useMutation({
    mutationKey: ['audiobook'],
    mutationFn: (data: CreateAudioRequest) => createAudio(data),
    onSuccess: () => {
      toast.success('Audiobook added successfully');
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to add audiobook');
    },
  });

  const onFormSubmit = (data: Partial<CreateAudioRequest>) => {
    addAudiobook(data as CreateAudioRequest);
  };

  return <AudiobookForm onFormSubmit={onFormSubmit} mode="add" />;
}
