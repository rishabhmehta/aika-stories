import { useQuery } from '@tanstack/react-query';
import { fetchAudioById } from '@/api/audios';

export const useContentById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => fetchAudioById(id as string),
    enabled: enabled && !!id,
    refetchOnWindowFocus: false,
  });
};

export default useContentById;
