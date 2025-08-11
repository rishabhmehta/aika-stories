import { Card, CardContent } from '../card';
import { Skeleton } from './skeleton';

const CardSkeleton = ({ cards = 5 }) => (
  <>
    {Array.from({ length: cards }).map((_, cardIdx) => (
      <Card key={cardIdx} className="border-none drop-shadow-xs">
        <CardContent className="space-y-2 py-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-3 rounded-full" />
            <Skeleton className="h-3 w-10" />
          </div>
        </CardContent>
      </Card>
    ))}
  </>
);

export default CardSkeleton;
