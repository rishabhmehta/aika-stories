import { updateContent } from '@/api/content';
import { AddNewAudiobookRequest } from '@/interfaces/content';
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
    mutationFn: (data: Partial<AddNewAudiobookRequest>) =>
      updateContent(contentId, data),
    onSuccess,
    onError,
  });

  return { mutate };
};

export default useUpdateContent;
