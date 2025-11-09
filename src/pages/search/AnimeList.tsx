import { Link } from "react-router";
import { AnimeCardSkeleton } from "./AnimeCardSkeleton";
import type { JikanSearchEntry } from "../../api/jikan.types";
import { JIKAN_PAGINATION_LENGTH } from "../../api/jikan";

interface AnimeListProps {
  entries: JikanSearchEntry[];
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  leftoverEntries: number;
}

export function AnimeList({
  entries,
  isLoading = false,
  isFetchingNextPage = false,
  leftoverEntries = JIKAN_PAGINATION_LENGTH,
}: AnimeListProps) {
  // Show only skeletons if initial load
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: leftoverEntries }).map((_, i) => (
          <AnimeCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Empty state
  if (!entries.length) {
    return (
      <p className="mt-8 text-center text-gray-400">
        No results found. Try a different search.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {entries.map((anime) => (
        <Link
          key={anime.mal_id}
          to={`/anime/${anime.mal_id}`}
          className="flex flex-col overflow-hidden rounded-2xl bg-white shadow transition duration-200 hover:scale-105 hover:shadow-lg dark:bg-gray-800 hover:dark:bg-gray-700"
        >
          <img
            src={
              anime.images.jpg?.large_image_url ?? anime.images.jpg?.image_url
            }
            alt={anime.title}
            className="h-60 w-full object-cover"
            loading="lazy"
          />
          <div className="flex flex-1 flex-col p-3">
            <h3 className="mb-1 line-clamp-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
              {anime.title_english || anime.title}
            </h3>
            <p className="mb-2 line-clamp-1 text-sm text-gray-500 italic">
              {anime.title_japanese}
            </p>
            <p className="line-clamp-3 flex-1 text-xs text-gray-600 dark:text-gray-400">
              {anime.synopsis || "No synopsis available."}
            </p>
          </div>
        </Link>
      ))}

      {/* Inline skeletons for currently fetching next page */}
      {isFetchingNextPage &&
        Array.from({ length: leftoverEntries }).map((_, i) => (
          <AnimeCardSkeleton key={`next-${i}`} />
        ))}
    </div>
  );
}
