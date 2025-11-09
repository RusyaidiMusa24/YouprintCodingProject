import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import {
  type RootState,
  type AppDispatch,
  useStoreSelector,
  useStoreDispatch,
} from "../../stores";
import { setQuery, setResults } from "../../stores/animeSearchSlice";
import { AnimeList } from "./AnimeList";
import { fetchAnimeSearch, JIKAN_PAGINATION_LENGTH } from "../../api/jikan";
import type { JikanSearchEntry } from "../../api/jikan.types";
import { useDebounce } from "../../hooks/useDebounce";

function App() {
  const dispatch = useStoreDispatch<AppDispatch>();
  const reduxQuery = useStoreSelector(
    (state: RootState) => state.animeSearch.query,
  );
  const reduxResults = useStoreSelector(
    (state: RootState) => state.animeSearch.results,
  );

  const [query, setQueryState] = useState(reduxQuery ?? "");
  const debouncedQuery = useDebounce(query, 250);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["animeSearch", debouncedQuery],
    queryFn: async ({ pageParam }) => {
      if (!debouncedQuery.trim()) return { data: [], pagination: undefined };
      return fetchAnimeSearch(debouncedQuery, pageParam);
    },
    getNextPageParam: (lastPage) => {
      if (!lastPage?.pagination?.has_next_page) return undefined;
      return lastPage.pagination.current_page + 1;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60,
    enabled: !!debouncedQuery.trim(),
  });

  useEffect(() => {
    if (!data) return;
    const results = data.pages.flatMap((p) => p?.data ?? []);
    dispatch(setResults(results));
    dispatch(setQuery(debouncedQuery));
  }, [data, dispatch, debouncedQuery]);

  // Infinite scroll observer
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Show either Redux results or fetched results
  const results: JikanSearchEntry[] =
    data?.pages?.flatMap((p) => p?.data ?? []) ?? reduxResults;

  // Check how many entries are leftover for skeleton
  const lastEntry = data?.pages?.at(-1)?.pagination;
  const leftoverEntries = lastEntry
    ? Math.min(
        JIKAN_PAGINATION_LENGTH,
        lastEntry.items.total - lastEntry.items.count,
      )
    : JIKAN_PAGINATION_LENGTH;

  return (
    <div className="min-h-screen w-full bg-gray-100 text-white dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 p-4">
        <input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQueryState(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-gray-800 p-2 text-white placeholder-gray-400"
        />
        {isError && (
          <p className="text-red-500">Error: {(error as Error).message}</p>
        )}

        <AnimeList
          entries={results}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
          leftoverEntries={leftoverEntries}
        />

        <div ref={loadMoreRef} className="h-10" />
      </div>
    </div>
  );
}

export default App;
