import { updateAudio } from '@/api/audios';
import { CreateAudioRequest } from '@/interfaces/audios';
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
  const { mutate, mutateAsync } = useMutation({
    mutationKey: ['contents', contentId],
    mutationFn: (data: Partial<CreateAudioRequest>) =>
      updateAudio(contentId, data),
    onSuccess,
    onError,
  });

  return { mutate, mutateAsync };
};

export default useUpdateContent;
