interface SkeletonProps {
  className?: string;
}

// Base shimmer block. Compose these to build any loading placeholder.
export const Skeleton = ({ className = "" }: SkeletonProps) => (
  <div className={`animate-pulse bg-gray-300/60 rounded ${className}`} />
);

// Product card placeholder used on the Menu grid.
export const ProductCardSkeleton = () => (
  <div className="bg-white shadow-lg rounded-lg p-4">
    <Skeleton className="h-40 w-full rounded-md" />
    <Skeleton className="h-5 w-3/4 mt-4" />
    <Skeleton className="h-4 w-1/3 mt-2" />
    <Skeleton className="h-10 w-full mt-4 rounded-full" />
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

// Product detail placeholder.
export const ProductDetailSkeleton = () => (
  <div className="flex flex-col md:flex-row gap-8">
    <Skeleton className="w-full md:w-1/2 h-64 sm:h-80 md:h-[400px] rounded-lg" />
    <div className="w-full md:w-1/2 space-y-4">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-24 w-full mt-4" />
      <Skeleton className="h-12 w-full mt-6 rounded-2xl" />
    </div>
  </div>
);

export const OrderCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow-lg p-6 space-y-3">
    <Skeleton className="h-5 w-1/2" />
    <Skeleton className="h-4 w-1/3" />
    <Skeleton className="h-16 w-full" />
  </div>
);
