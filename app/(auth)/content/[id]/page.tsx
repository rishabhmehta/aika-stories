'use client';

import { useParams } from 'next/navigation';
// import { Avatar, AvatarImage } from '@/components/ui/avatar';
// import { AudioPlayer } from '@/components/ui/audio-player';
import { useQuery } from '@tanstack/react-query';
import { fetchAudioById } from '@/api/audios';
// import { getPresignedUrl } from '@/api/upload';
import AudiobookForm from '../_components/audiobook-form/index';

export default function AudiobookModal() {
  const params = useParams();

  const contentId = params.id as string;

  const {
    data: apiResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['content', contentId],
    queryFn: () => fetchAudioById(contentId),
    enabled: !!contentId,
  });

  const content = apiResponse?.data;
  // const audioFile = content?.audioFile;

  // const { data: presignedData } = useQuery({
  //   queryKey: ['audio', contentId],
  //   queryFn: () => getPresignedUrl(audioFile),
  //   enabled: !!audioFile,
  // });

  // const audioUrl = presignedData?.data.data;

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

  // console.log('cover_image:', content.cover_image);

  return (
    <AudiobookForm
      onFormSubmit={() => {}}
      // deleteContent={deleteContent}
      defaultValues={content}
      mode="view"
    />
  );
}
