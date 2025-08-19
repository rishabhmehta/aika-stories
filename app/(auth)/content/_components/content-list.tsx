import CardSkeleton from '@/components/ui/skeletons/card-skeleton';
import AudiobookCard from './audiobook-card';
import { type AudioData } from '@/interfaces/audios';
import { type RefObject } from 'react';

interface ContentListProps {
  contents: AudioData[];
  loadMoreRef: RefObject<HTMLDivElement | null>;
  isFetchingNextPage: boolean;
}

const ContentList = ({
  contents,
  loadMoreRef,
  isFetchingNextPage,
}: ContentListProps) => {
  return (
    <section className="hide-scrollbar grid max-h-[calc(100vh-8rem)] grid-cols-1 gap-4 overflow-y-auto px-4 sm:grid-cols-2 sm:p-4 xl:grid-cols-3 2xl:grid-cols-4">
      {contents.map((content) => (
        <div key={content._id} className="p-1">
          <AudiobookCard audiobook={content} />
        </div>
      ))}
      <div ref={loadMoreRef} style={{ height: '1px' }} />
      {isFetchingNextPage && (
        <section className="col-span-full grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <CardSkeleton cards={4} />
        </section>
      )}
    </section>
  );
};

export default ContentList;
