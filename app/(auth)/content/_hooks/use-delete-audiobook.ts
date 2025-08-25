import { useSoftDeleteAudio } from '@/hooks/mutations/use-audios';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AudioSoftDeleteResponse } from '@/interfaces/audios';
import type { ApiResponse } from '@/interfaces';

type UseDeleteContentProps = {
  contentId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

const useDeleteContent = ({ contentId, ...rest }: UseDeleteContentProps) => {
  const { mutate } = useSoftDeleteAudio(
    contentId,
    rest as UseMutationOptions<
      ApiResponse<AudioSoftDeleteResponse>,
      Error,
      void,
      unknown
    >,
  );
  return { deleteContent: mutate };
};

export default useDeleteContent;
