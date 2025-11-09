import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAnimeById } from "../../api/jikan";
import type { JikanSearchEntry } from "../../api/jikan.types";

export default function AnimeDetails() {
  const { malId } = useParams<{ malId: string }>();

  const {
    data: anime,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["animeDetails", malId],
    queryFn: () => fetchAnimeById(Number(malId)),
    enabled: !!malId,
    staleTime: 1000 * 60,
  });

  if (isLoading) {
    return (
      <div>
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-6">
          <div className="mb-6 h-16 w-16 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-6">
        <svg
          className="mb-6 h-16 w-16 animate-bounce text-red-500"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01M12 3C7.031 3 3 7.031 3 12s4.031 9 9 9 9-4.031 9-9-4.031-9-9-9z"
          />
        </svg>
        <p className="text-center text-lg font-semibold text-red-500">
          Oops! Something went wrong.
        </p>
        <p className="mt-2 text-center text-gray-400">
          {(error as Error).message}
        </p>
      </div>
    );
  }

  if (!anime) return null;

  return (
    <div className="flex min-h-screen justify-center bg-gray-900 p-6 text-white">
      <div
        className="animate-in fade-in w-full max-w-6xl duration-300"
        key={malId}
      >
        <Link
          to="/"
          className="mb-4 inline-block text-blue-400 hover:underline"
        >
          ← Back to search
        </Link>

        {/* Hero Section */}
        <div className="mb-8 grid items-start gap-6 md:grid-cols-[18rem_1fr]">
          {/* Poster */}
          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Title + optional trailer */}
          <div className="flex h-full flex-col gap-4">
            {/* Title */}
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">
                {anime.title_english || anime.title}
              </h1>
              <h2 className="py-2 text-xl text-gray-400 italic">
                {anime.title_japanese}
              </h2>
              {anime.title_synonyms.length > 0 && (
                <p className="text-sm text-gray-400">
                  Also known as: {anime.title_synonyms.join(", ")}
                </p>
              )}
            </div>

            {/* Trailer (conditionally rendered) */}
            {anime.trailer?.embed_url ? (
              <div className="flex-1 overflow-hidden rounded-lg shadow-lg">
                <iframe
                  src={anime.trailer.embed_url}
                  title="Anime Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <Stats anime={anime} />
            )}
          </div>
        </div>
        {anime.trailer?.embed_url && <Stats anime={anime} />}
      </div>
    </div>
  );
}

function Stats({ anime }: { anime: JikanSearchEntry }) {
  return (
    <>
      {/* Stats Section */}
      <div className="mb-6 flex flex-wrap gap-4 text-sm text-gray-300">
        <span>
          ⭐ Score: {anime.score ?? "N/A"} (by{" "}
          {anime.scored_by?.toLocaleString()})
        </span>
        <span>Rank: {anime.rank ?? "N/A"}</span>
        <span>Popularity: {anime.popularity ?? "N/A"}</span>
        <span>Favorites: {anime.favorites ?? "N/A"}</span>
      </div>

      {/* Details Section */}
      <div className="grid grid-cols-1 gap-6 text-sm text-gray-300 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span>Type: {anime.type}</span>
          <span>Source: {anime.source}</span>
          <span>Episodes: {anime.episodes ?? "?"}</span>
          <span>Duration: {anime.duration}</span>
          <span>Rating: {anime.rating}</span>
          <span>Status: {anime.status}</span>
          <span>Airing: {anime.airing ? "Yes" : "No"}</span>
          <span>
            Season: {anime.season} {anime.year}
          </span>
          {anime.broadcast.string && (
            <span>Broadcast: {anime.broadcast.string}</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {anime.studios.length > 0 && (
            <span>Studios: {anime.studios.map((s) => s.name).join(", ")}</span>
          )}
          {anime.producers.length > 0 && (
            <span>
              Producers: {anime.producers.map((p) => p.name).join(", ")}
            </span>
          )}
          {anime.licensors.length > 0 && (
            <span>
              Licensors: {anime.licensors.map((l) => l.name).join(", ")}
            </span>
          )}
          {anime.genres.length > 0 && (
            <span>Genres: {anime.genres.map((g) => g.name).join(", ")}</span>
          )}
          {anime.explicit_genres.length > 0 && (
            <span>
              Explicit: {anime.explicit_genres.map((g) => g.name).join(", ")}
            </span>
          )}
          {anime.themes.length > 0 && (
            <span>Themes: {anime.themes.map((t) => t.name).join(", ")}</span>
          )}
          {anime.demographics.length > 0 && (
            <span>
              Demographics: {anime.demographics.map((d) => d.name).join(", ")}
            </span>
          )}
        </div>
      </div>

      {/* Synopsis */}
      <div className="mt-6 text-gray-200">
        <h3 className="mb-2 text-xl font-semibold">Synopsis</h3>
        <p>{anime.synopsis || "No synopsis available."}</p>
      </div>

      {/* Background */}
      {anime.background && (
        <div className="mt-6 text-gray-300">
          <h3 className="mb-2 text-xl font-semibold">Background</h3>
          <p>{anime.background}</p>
        </div>
      )}
    </>
  );
}
