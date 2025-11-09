import { Link } from "react-router";
import { AnimeCardSkeleton } from "./AnimeCardSkeleton";
import type { JikanSearchEntry } from "./api/jikan.types";
import { JIKAN_PAGINATION_LENGTH } from "./api/jikan";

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
      <p className="text-center text-gray-400 mt-8">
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
          className="flex flex-col rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-200 bg-white dark:bg-gray-800"
        >
          <img
            src={
              anime.images.jpg?.large_image_url ?? anime.images.jpg?.image_url
            }
            alt={anime.title}
            className="w-full h-60 object-cover"
            loading="lazy"
          />
          <div className="p-3 flex flex-col flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg mb-1 line-clamp-1">
              {anime.title_english || anime.title}
            </h3>
            <p className="text-sm text-gray-500 italic mb-2 line-clamp-1">
              {anime.title_japanese}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 flex-1">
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
