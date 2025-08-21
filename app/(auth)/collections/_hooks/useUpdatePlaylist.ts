import { updatePlaylistById } from '@/api/playlists';
import { useMutation } from '@tanstack/react-query';
import { Playlist } from '@/interfaces/playlist';

type UseUpdatePlaylistProps = {
  playlistId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

const useUpdatePlaylist = ({ playlistId, ...rest }: UseUpdatePlaylistProps) => {
  const { mutate } = useMutation({
    mutationFn: (data: Partial<Playlist>) =>
      updatePlaylistById(playlistId, data),
    ...rest,
  });
  return { updatePlaylist: mutate };
};

export default useUpdatePlaylist;
