'use client';

import AudiobookForm from '../_components/audiobook-form';
import { useMutation } from '@tanstack/react-query';
import { addNewAudiobook } from '@/api/content';
import { toast } from '@/components/ui/toast';
import { AddNewAudiobookRequest } from '@/interfaces/content';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  const { mutate: addAudiobook } = useMutation({
    mutationKey: ['audiobook'],
    mutationFn: (data: AddNewAudiobookRequest) => addNewAudiobook(data),
    onSuccess: () => {
      toast.success('Audiobook added successfully');
      router.push('/content');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to add audiobook');
    },
  });

  const onFormSubmit = (data: Partial<AddNewAudiobookRequest>) => {
    addAudiobook(data as AddNewAudiobookRequest);
  };

  return <AudiobookForm onFormSubmit={onFormSubmit} mode="add" />;
}
