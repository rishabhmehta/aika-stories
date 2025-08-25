'use client';

import AudiobookForm from '../_components/audiobook-form/index';
import { toast } from '@/components/ui/toast';
import { CreateAudioRequest } from '@/interfaces/audios';
import { useRouter } from 'next/navigation';
import { useCreateAudio } from '@/hooks/mutations/use-audios';

export default function Page() {
  const router = useRouter();
  const { mutateAsync: addAudiobook } = useCreateAudio({
    onSuccess: () => {
      toast.success('Audiobook added successfully');
      router.push('/content');
    },
    onError: (error: Error) => {
      toast.failed(error.message ?? 'Failed to add audiobook');
    },
  });

  const onFormSubmit = async (data: Partial<CreateAudioRequest>) => {
    await addAudiobook(data as CreateAudioRequest);
  };

  return <AudiobookForm onFormSubmit={onFormSubmit} mode="add" />;
}
