import { softDeleteAudio } from '@/api/audios';
import { useMutation } from '@tanstack/react-query';

type UseDeleteContentProps = {
  contentId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

const useDeleteContent = ({ contentId, ...rest }: UseDeleteContentProps) => {
  const { mutate } = useMutation({
    mutationFn: () => softDeleteAudio(contentId),
    ...rest,
  });
  return { deleteContent: mutate };
};

export default useDeleteContent;
