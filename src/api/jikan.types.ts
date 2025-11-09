export interface JikanSearchResult {
  data: JikanSearchEntry[];
  pagination: JikanPagination;
}

export interface JikanSearchEntry {
  mal_id: number;
  url: string;
  images: { [key: string]: JikanImageURL };
  trailer: JikanTrailer;
  approved: boolean;
  titles: JikanTitle[];
  title: string;
  title_english: string;
  title_japanese: string;
  title_synonyms: string[];
  type: string;
  source: string;
  episodes: number;
  status: string;
  airing: boolean;
  aired: JikanAired;
  duration: string;
  rating: string;
  score: number;
  scored_by: number;
  rank: number;
  popularity: number;
  members: number;
  favorites: number;
  synopsis: string;
  background: string;
  season: string;
  year: number;
  broadcast: JikanBroadcast;
  producers: JikanDemographic[];
  licensors: JikanDemographic[];
  studios: JikanDemographic[];
  genres: JikanDemographic[];
  explicit_genres: JikanDemographic[];
  themes: JikanDemographic[];
  demographics: JikanDemographic[];
}

export interface JikanAired {
  from: string;
  to: string;
  prop: JikanAiredProperty;
}

export interface JikanAiredProperty {
  from: JikanDate;
  to: JikanDate;
  string: string;
}

export interface JikanDate {
  day: number;
  month: number;
  year: number;
}

export interface JikanBroadcast {
  day: string;
  time: string;
  timezone: string;
  string: string;
}

export interface JikanDemographic {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface JikanImageURL {
  image_url: string;
  small_image_url: string;
  large_image_url: string;
}

export interface JikanTitle {
  type: string;
  title: string;
}

export interface JikanTrailer {
  youtube_id: string;
  url: string;
  embed_url: string;
}

export interface JikanPagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: JikanPaginationItems;
}

export interface JikanPaginationItems {
  count: number;
  total: number;
  per_page: number;
}
