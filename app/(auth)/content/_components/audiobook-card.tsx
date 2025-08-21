import { toast } from '@/components/ui/toast';
import { AudioData } from '@/interfaces/audios';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import useUpdateContent from '../_hooks/use-update-audiobook';
import useDeleteContent from '../_hooks/use-delete-audiobook';
import ActionMenu from '@/components/ui/action-menu';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  // CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Crown } from 'lucide-react';
import { audioQueries } from '@/api/react-query/audios';
// import { FaStar } from 'react-icons/fa';
// import { formatDuration } from '@/utils/formatted-duration';

const AudiobookCard = ({ audiobook }: { audiobook: AudioData }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const contentId = audiobook._id;

  const { mutate: markAsPremium } = useUpdateContent({
    contentId,
    onSuccess: () => {
      if (audiobook.premium) {
        toast.success('Marked as free successfully');
      } else {
        toast.success('Marked as premium successfully');
      }
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
    },
    onError: (error) => {
      toast.failed(
        error.message ??
          (audiobook.premium === false
            ? 'Failed to mark as premium'
            : 'Failed to mark as Free'),
      );
    },
  });

  // const { mutate: markAsFeatured } = useUpdateContent({
  //   contentId,
  //   onSuccess: () => {
  //     if (audiobook.featured === 1) {
  //       toast.success('Marked as Not featured successfully');
  //     } else {
  //       toast.success('Marked as featured successfully');
  //     }
  //     queryClient.invalidateQueries({ queryKey: ['contents'] });
  //   },
  //   onError: (error) => {
  //     toast.failed(
  //       error.message ??
  //         (audiobook.featured === 0
  //           ? 'Failed to mark as Featured'
  //           : 'Failed to mark as Not Featured'),
  //     );
  //   },
  // });

  const { deleteContent } = useDeleteContent({
    contentId,
    onSuccess: () => {
      toast.success('Deleted successfully');
      queryClient.invalidateQueries({ queryKey: [audioQueries.audio.Key] });
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to delete');
    },
  });

  const menuitems = [
    {
      id: 1,
      label: 'View Details',
      onClick: () => {
        router.push(`/content/${audiobook._id}`);
      },
      onMouseEnter: () => {
        router.prefetch(`/content/${audiobook._id}`);
      },
    },

    {
      id: 2,
      label: 'Edit',
      onClick: () => {
        router.push(`/content/${audiobook._id}/edit-audiobook`);
      },
      onMouseEnter: () => {
        router.prefetch(`/content/${audiobook._id}/edit-audiobook`);
      },
    },
    {
      id: 3,
      label: audiobook.premium ? 'Mark as Free' : 'Mark as Premium',
      onClick: () => {
        markAsPremium({
          premium: !audiobook.premium,
        });
      },
    },
    // {
    //   id: 4,
    //   label:
    //     audiobook.featured === 1 ? 'Mark as Not Featured' : 'Mark as Featured',
    //   onClick: () => {
    //     markAsFeatured({
    //       featured: audiobook.featured === 1 ? 0 : 1,
    //     });
    //   },
    // },
    {
      id: 5,
      label: <p className="text-failed">Delete</p>,
      onClick: deleteContent,
    },
  ];

  const category = audiobook.categoryId;

  return (
    <Card className="drop-shadow-card border-card gap-4 p-4">
      <CardHeader className="flex items-center gap-4 px-0">
        {category && (
          <Badge variant="morning" className="self-start">
            {category.title}
          </Badge>
        )}

        <div className="ml-auto flex items-center justify-between gap-2">
          {audiobook.premium && (
            <Badge variant="premium" className="ml-2">
              <Crown className="size-3.5" />
              {'Premium'}
            </Badge>
          )}

          <ActionMenu alignment="vertical" items={menuitems} />
        </div>
      </CardHeader>
      <CardTitle className="flex gap-2 px-0">
        {/* {audiobook.featured === 1 && <FaStar className="text-amber size-3.5" />} */}
        <h2 className="text-base font-bold text-black">{audiobook.title}</h2>
      </CardTitle>
      <CardContent className="flex flex-row gap-2 px-0">
        {/* <Badge variant="session">{audiobook?.sessions} Sessions</Badge> */}
        {/* <Badge variant="time">
          {formatDuration(Number(audiobook.audioFile.duration) * 1000)}
        </Badge> */}
        <Badge variant={audiobook.status ? 'published' : 'draft'}>
          {audiobook.status ? 'Published' : 'Draft'}
        </Badge>
      </CardContent>
      {/* TODO: add raleway font in css file */}
      <CardFooter className="text-grayscale-500 raleway self-end px-0 text-xs">
        {'Last updated:'}{' '}
        {new Date(audiobook.updatedAt).toLocaleDateString('en-IN')}
      </CardFooter>
    </Card>
  );
};

export default AudiobookCard;
