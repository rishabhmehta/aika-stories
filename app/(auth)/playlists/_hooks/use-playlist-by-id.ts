import { useQuery } from '@tanstack/react-query';
import { getPlaylistById } from '@/api/playlists';

export const usePlaylistById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['playlists', id],
    queryFn: () => getPlaylistById(id as string),
    enabled: enabled && !!id,
  });
};

export default usePlaylistById;
