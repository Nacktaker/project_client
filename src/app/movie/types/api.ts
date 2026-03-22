// ===== COMMON =====
export interface ResultsList<T> {
  readonly page: number;
  readonly total_pages: number;
  readonly total_results: number;
  readonly results: readonly T[];
}

// ===== GENRE =====
export interface Genre {
  readonly id: number;
  readonly name: string;
}

// ===== MOVIE =====
export interface Movie {
  readonly id: number;
  readonly title: string;
  readonly original_title: string;
  readonly overview: string;
  readonly poster_path: string | null;
  readonly backdrop_path: string | null;
  readonly release_date: string;
  readonly vote_average: number;
  readonly vote_count: number;
  readonly popularity: number;
  readonly genre_ids: readonly number[];
  readonly adult: boolean;
  readonly original_language: string;
}

export interface MovieDetail extends Omit<Movie, 'genre_ids'> {
  readonly genres: readonly Genre[];
  readonly runtime: number | null;
  readonly status: string;
  readonly tagline: string;
  readonly budget: number;
  readonly revenue: number;
  readonly homepage: string;
  readonly credits: Credits;
  readonly videos: VideoResults;
}

// ===== TV =====
export interface TvShow {
  readonly id: number;
  readonly name: string;
  readonly original_name: string;
  readonly overview: string;
  readonly poster_path: string | null;
  readonly backdrop_path: string | null;
  readonly first_air_date: string;
  readonly vote_average: number;
  readonly vote_count: number;
  readonly popularity: number;
  readonly genre_ids: readonly number[];
  readonly original_language: string;
}

export interface TvDetail extends Omit<TvShow, 'genre_ids'> {
  readonly genres: readonly Genre[];
  readonly number_of_seasons: number;
  readonly number_of_episodes: number;
  readonly status: string;
  readonly tagline: string;
  readonly homepage: string;
  readonly created_by: readonly Creator[];
  readonly credits: Credits;
  readonly videos: VideoResults;
}

export interface Creator {
  readonly id: number;
  readonly name: string;
  readonly profile_path: string | null;
}

// ===== CAST / CREDITS =====
export interface CastMember {
  readonly id: number;
  readonly name: string;
  readonly character: string;
  readonly profile_path: string | null;
  readonly order: number;
}

export interface CrewMember {
  readonly id: number;
  readonly name: string;
  readonly job: string;
  readonly department: string;
  readonly profile_path: string | null;
}

export interface Credits {
  readonly cast: readonly CastMember[];
  readonly crew: readonly CrewMember[];
}

// ===== VIDEO =====
export interface Video {
  readonly id: string;
  readonly key: string;
  readonly name: string;
  readonly site: string;
  readonly type: string;
  readonly official: boolean;
}

export interface VideoResults {
  readonly results: readonly Video[];
}

// ===== SEARCH =====
export type SearchResult = (Movie | TvShow) & {
  readonly media_type: 'movie' | 'tv';
};

export interface MultiSearchResult {
  readonly page: number;
  readonly total_pages: number;
  readonly total_results: number;
  readonly results: readonly SearchResult[];
}
