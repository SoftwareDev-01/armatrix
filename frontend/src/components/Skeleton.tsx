export default function Skeleton({ className }: { className?: string }) {
    return (
        <div
            className={`bg-gray-200 dark:bg-white/10 animate-pulse rounded ${className}`}
        ></div>
    );
}

export function TeamCardSkeleton() {
    return (
        <div className="relative bg-white dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-sm flex flex-col items-center">
            <Skeleton className="w-28 h-28 rounded-full mb-4" />
            <Skeleton className="w-3/4 h-6 mb-2" />
            <Skeleton className="w-1/2 h-4 mb-4" />
            <Skeleton className="w-full h-12 mb-6" />
            <Skeleton className="w-32 h-10 rounded-full" />
        </div>
    );
}
