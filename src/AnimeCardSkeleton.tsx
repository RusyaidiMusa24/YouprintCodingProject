export function AnimeCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden shadow bg-gray-300 dark:bg-gray-800 animate-pulse">
      <div className="h-60 bg-gray-400 dark:bg-gray-700" />
      <div className="p-3 space-y-2">
        <div className="h-5 w-3/4 bg-gray-400 dark:bg-gray-700 rounded" />
        <div className="h-3 w-1/2 bg-gray-400 dark:bg-gray-700 rounded" />
        <div className="h-3 w-full bg-gray-400 dark:bg-gray-700 rounded" />
        <div className="h-3 w-5/6 bg-gray-400 dark:bg-gray-700 rounded" />
        <div className="h-3 w-2/3 bg-gray-400 dark:bg-gray-700 rounded" />
      </div>
    </div>
  );
}
