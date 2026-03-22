import { httpResource } from '@angular/common/http';
import {
  Movie,
  MovieDetail,
  MultiSearchResult,
  ResultsList,
  TvDetail,
  TvShow,
} from '../types';

const API_KEY = 'd072712e5cfc52680f45e3620c0f2eaf';
const BASE_URL = 'https://api.themoviedb.org/3';
const BASE_PARAMS = { api_key: API_KEY, language: 'th-TH' };

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
export const POSTER_URL = `${IMAGE_BASE_URL}/w500`;
export const BACKDROP_URL = `${IMAGE_BASE_URL}/original`;
export const PROFILE_URL = `${IMAGE_BASE_URL}/w185`;

// ===== MOVIE RESOURCES =====

export interface MovieListParams {
  readonly page?: string;
}

export function popularMoviesResource(params: () => MovieListParams | undefined) {
  return httpResource<ResultsList<Movie>>(() =>
    params()
      ? {
          url: `${BASE_URL}/movie/popular`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}

export function nowPlayingMoviesResource(params: () => MovieListParams | undefined) {
  return httpResource<ResultsList<Movie>>(() =>
    params()
      ? {
          url: `${BASE_URL}/movie/now_playing`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}

export function topRatedMoviesResource(params: () => MovieListParams | undefined) {
  return httpResource<ResultsList<Movie>>(() =>
    params()
      ? {
          url: `${BASE_URL}/movie/top_rated`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}

export function movieDetailResource(id: () => string | undefined) {
  return httpResource<MovieDetail>(() =>
    id()
      ? {
          url: `${BASE_URL}/movie/${id()}`,
          params: { ...BASE_PARAMS, append_to_response: 'credits,videos' },
        }
      : undefined,
  );
}

// ===== TV RESOURCES =====

export function popularTvResource(params: () => MovieListParams | undefined) {
  return httpResource<ResultsList<TvShow>>(() =>
    params()
      ? {
          url: `${BASE_URL}/tv/popular`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}

export function topRatedTvResource(params: () => MovieListParams | undefined) {
  return httpResource<ResultsList<TvShow>>(() =>
    params()
      ? {
          url: `${BASE_URL}/tv/top_rated`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}

export function tvDetailResource(id: () => string | undefined) {
  return httpResource<TvDetail>(() =>
    id()
      ? {
          url: `${BASE_URL}/tv/${id()}`,
          params: { ...BASE_PARAMS, append_to_response: 'credits,videos' },
        }
      : undefined,
  );
}

// ===== SEARCH RESOURCE =====

export interface SearchResourceParams {
  readonly query?: string;
  readonly page?: string;
}

export function searchMultiResource(params: () => SearchResourceParams | undefined) {
  return httpResource<MultiSearchResult>(() =>
    params()?.query
      ? {
          url: `${BASE_URL}/search/multi`,
          params: { ...BASE_PARAMS, ...params()! },
        }
      : undefined,
  );
}
