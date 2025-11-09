export function AnimeCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-gray-300 shadow dark:bg-gray-800">
      <div className="h-60 bg-gray-400 dark:bg-gray-700" />
      <div className="space-y-2 p-3">
        <div className="h-5 w-3/4 rounded bg-gray-400 dark:bg-gray-700" />
        <div className="h-3 w-1/2 rounded bg-gray-400 dark:bg-gray-700" />
        <div className="h-3 w-full rounded bg-gray-400 dark:bg-gray-700" />
        <div className="h-3 w-5/6 rounded bg-gray-400 dark:bg-gray-700" />
        <div className="h-3 w-2/3 rounded bg-gray-400 dark:bg-gray-700" />
      </div>
    </div>
  );
}
