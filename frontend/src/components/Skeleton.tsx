export default function Skeleton({ className }: { className?: string }) {
    return (
        <div
            className={`bg-gray-200 animate-pulse rounded ${className}`}
        ></div>
    );
}

export function TeamCardSkeleton() {
    return (
        <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100 flex flex-col items-center">
            <Skeleton className="w-28 h-28 rounded-full mb-4" />
            <Skeleton className="w-3/4 h-6 mb-2" />
            <Skeleton className="w-1/2 h-4 mb-4" />
            <Skeleton className="w-full h-12 mb-6" />
            <Skeleton className="w-32 h-10 rounded-full" />
        </div>
    );
}
