import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAnimeById } from "./api/jikan";
import type { JikanSearchEntry } from "./api/jikan.types";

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
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6">
        <div className="w-16 h-16 border-4 border-gray-700 border-t-blue-500 rounded-full animate-spin mb-6"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6">
        <svg
          className="w-16 h-16 text-red-500 mb-6 animate-bounce"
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
        <p className="text-red-500 text-lg font-semibold text-center">
          Oops! Something went wrong.
        </p>
        <p className="text-gray-400 mt-2 text-center">
          {(error as Error).message}
        </p>
      </div>
    );
  }

  if (!anime) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex justify-center">
      <div className="w-full max-w-6xl">
        <Link
          to="/"
          className="text-blue-400 hover:underline mb-4 inline-block"
        >
          ← Back to search
        </Link>

        {/* Hero Section */}
        <div className="grid md:grid-cols-[18rem_1fr] gap-6 mb-8 items-start">
          {/* Poster */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title + optional trailer */}
          <div className="flex flex-col gap-4 h-full">
            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">
                {anime.title_english || anime.title}
              </h1>
              <h2 className="text-xl text-gray-400 italic">
                {anime.title_japanese}
              </h2>
              {anime.title_synonyms.length > 0 && (
                <p className="text-gray-400 text-sm">
                  Also known as: {anime.title_synonyms.join(", ")}
                </p>
              )}
            </div>

            {/* Trailer (conditionally rendered) */}
            {anime.trailer?.embed_url ? (
              <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src={anime.trailer.embed_url}
                  title="Anime Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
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
      <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-6">
        <span>
          ⭐ Score: {anime.score ?? "N/A"} (by{" "}
          {anime.scored_by?.toLocaleString()})
        </span>
        <span>Rank: {anime.rank ?? "N/A"}</span>
        <span>Popularity: {anime.popularity ?? "N/A"}</span>
        <span>Favorites: {anime.favorites ?? "N/A"}</span>
      </div>

      {/* Details Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300 text-sm">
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
        <h3 className="text-xl font-semibold mb-2">Synopsis</h3>
        <p>{anime.synopsis || "No synopsis available."}</p>
      </div>

      {/* Background */}
      {anime.background && (
        <div className="mt-6 text-gray-300">
          <h3 className="text-xl font-semibold mb-2">Background</h3>
          <p>{anime.background}</p>
        </div>
      )}
    </>
  );
}
