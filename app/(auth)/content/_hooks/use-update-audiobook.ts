import { updateAudio } from '@/api/audios';
import { AudioData } from '@/interfaces/audios';
import { useMutation } from '@tanstack/react-query';

type UseUpdateContentProps = {
  contentId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

const useUpdateContent = ({
  contentId,
  onSuccess,
  onError,
}: UseUpdateContentProps) => {
  const { mutate } = useMutation({
    mutationKey: ['contents', contentId],
    mutationFn: (data: Partial<AudioData>) => updateAudio(contentId, data),
    onSuccess,
    onError,
  });

  return { mutate };
};

export default useUpdateContent;
