import { deletePlaylist, updatePlaylistById } from '@/api/playlists';
import { playlistQueries } from '@/api/react-query/playlists';
import ActionMenu from '@/components/ui/action-menu';
import { toast } from '@/components/ui/toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export const PlaylistActions = ({
  playlistId,
  isFeatured,
  isRecommended,
  setViewPlaylistId,
}: {
  playlistId: string;
  currentStatus: string;
  isFeatured: boolean;
  isRecommended: boolean;
  setViewPlaylistId: (id: string | null) => void;
}) => {
  const router = useRouter();

  const queryClient = useQueryClient();

  const { mutate: toggleFeatured } = useMutation({
    mutationFn: () => {
      return updatePlaylistById(playlistId, {
        featured: !isFeatured,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [playlistQueries.playlists.key],
      });
    },
  });

  const { mutate: toggleRecommended } = useMutation({
    mutationFn: () => {
      return updatePlaylistById(playlistId, {
        recommended: isRecommended ? false : true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [playlistQueries.playlists.key],
      });
    },
  });

  const { mutate: deleteMutation } = useMutation({
    mutationFn: () => {
      return deletePlaylist(playlistId, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [playlistQueries.playlists.key],
      });
      toast.success('Playlist deleted successfully');
    },
  });

  const menuItems = [
    {
      id: 1,
      label: 'View Details',
      onClick: () => {
        setViewPlaylistId(playlistId);
      },
    },
    {
      id: 2,
      label: 'Edit',
      onClick: () => {
        router.push(`/playlists/edit-playlist?id=${playlistId}`);
      },
    },
    {
      id: 3,
      label: isFeatured ? 'Remove from Featured' : 'Mark as Featured',
      onClick: () => toggleFeatured(),
    },
    {
      id: 4,
      label: isRecommended ? 'Remove from Recommended' : 'Recommend as Routine',
      onClick: () => toggleRecommended(),
    },
    {
      id: 5,
      label: <span className="text-failed">Delete</span>,
      onClick: () => deleteMutation(),
    },
  ];

  return <ActionMenu items={menuItems} alignment="horizontal" />;
};
