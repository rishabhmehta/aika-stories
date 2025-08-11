import { Skeleton } from './skeleton';

const ChartSkeleton = ({ charts = 2 }) => (
  <>
    {Array.from({ length: charts }).map((_, idx) => (
      <div
        key={idx}
        className="bg-background shadow-card w-full max-w-2xl space-y-4 rounded-md p-4"
      >
        <div className="space-y-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-3 w-48" />
        </div>
        <Skeleton className="h-48 w-full" />
      </div>
    ))}
  </>
);

export default ChartSkeleton;
