import type { JikanSearchEntry, JikanSearchResult } from "./jikan.types";

export const JIKAN_PAGINATION_LENGTH = 25;

// refer search: https://docs.api.jikan.moe/#tag/anime/operation/getAnimeSearch
export async function fetchAnimeSearch(
  query: string,
  page = 1,
  signal?: AbortSignal
): Promise<JikanSearchResult | undefined> {
  const encoded = encodeURIComponent(query);
  const url = `https://api.jikan.moe/v4/anime?q=${encoded}&page=${page}&limit=${JIKAN_PAGINATION_LENGTH}&sfw=1`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Jikan API error: ${res.status} ${body}`);
  }
  const json = await res.json();
  return {
    data: json.data,
    pagination: json.pagination,
  };
}

export async function fetchAnimeById(
  id: number,
  signal?: AbortSignal
): Promise<JikanSearchEntry | undefined> {
  const url = `https://api.jikan.moe/v4/anime/${id}/full`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Failed to fetch anime detail");
  const json = await res.json();
  return json.data;
}
