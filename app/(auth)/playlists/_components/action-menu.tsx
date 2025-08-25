import ActionMenu from '@/components/ui/action-menu';
import { toast } from '@/components/ui/toast';
import {
  useDeletePlaylist,
  useUpdatePlaylist,
} from '@/hooks/mutations/use-playlists';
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

  const { mutate: toggleFeatured } = useUpdatePlaylist(playlistId);

  const { mutate: toggleRecommended } = useUpdatePlaylist(playlistId);

  const { mutate: deleteMutation } = useDeletePlaylist({
    onSuccess: () => {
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
      onClick: () => toggleFeatured({ featured: !isFeatured }),
    },
    {
      id: 4,
      label: isRecommended ? 'Remove from Recommended' : 'Recommend as Routine',
      onClick: () =>
        toggleRecommended({ recommended: isRecommended ? false : true }),
    },
    {
      id: 5,
      label: <span className="text-failed">Delete</span>,
      onClick: () => deleteMutation(playlistId),
    },
  ];

  return <ActionMenu items={menuItems} alignment="horizontal" />;
};
