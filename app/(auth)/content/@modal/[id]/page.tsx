'use client';

import { useParams, useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { DialogTitle } from '@radix-ui/react-dialog';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { AudioPlayer } from '@/components/ui/audio-player';
import { useQuery } from '@tanstack/react-query';
import { getContentById } from '@/api/content';
import { getPresignedUrl } from '@/api/upload';

export default function AudiobookModal() {
  const params = useParams();
  const router = useRouter();

  const contentId = (params.id as string).split('-')[1];

  const {
    data: apiResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['content', contentId],
    queryFn: () => getContentById(contentId),
    enabled: !!contentId,
  });

  const content = apiResponse?.data;
  const audioFile = content?.file;

  const { data: presignedData } = useQuery({
    queryKey: ['audio', contentId],
    queryFn: () => getPresignedUrl(audioFile),
    enabled: !!audioFile,
  });

  const audioUrl = presignedData?.data.data;

  if (!contentId) {
    return null;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading content</div>;
  }

  if (!content) {
    return <div>No content found</div>;
  }

  console.log('cover_image:', content.cover_image);

  return (
    <Dialog open onOpenChange={() => router.back()}>
      <DialogContent>
        <DialogHeader className="border-b-accent -mt-2 w-full border-b-1 pb-4">
          <DialogTitle className="text-primary text-base font-bold">
            Content Details
          </DialogTitle>
        </DialogHeader>

        <h2 className="text-primary text-base font-bold">{content.name}</h2>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src={content.cover_image} alt="Cover Image" />
            </Avatar>
            <div>
              <h2 className="text-primary text-xs font-bold">{content.name}</h2>
              <p className="text-grayscale-500 text-xs font-medium">
                {content.description}
              </p>
            </div>
          </div>
          {audioUrl && <AudioPlayer src={audioUrl} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
