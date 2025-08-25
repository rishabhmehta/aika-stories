import { useUpdateAudio } from '@/hooks/mutations/use-audios';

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
  const { mutate, mutateAsync } = useUpdateAudio(contentId, {
    onSuccess,
    onError,
  });

  return { mutate, mutateAsync };
};

export default useUpdateContent;
