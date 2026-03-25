import { Routes } from '@angular/router';
import { CinemaxRoot } from './pages/cinemax-root/cinemax-root';

export default [
  {
    path: '',
    component: CinemaxRoot,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },

      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home-page/home-page').then((m) => m.HomePage),
      },

      {
        path: 'movies',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./pages/movies-list-page/movies-list-page').then((m) => m.MoviesListPage),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./pages/movie-detail-page/movie-detail-page').then((m) => m.MovieDetailPage),
          },
        ],
      },

      {
        path: 'tv',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./pages/tv-list-page/tv-list-page').then((m) => m.TvListPage),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./pages/tv-detail-page/tv-detail-page').then((m) => m.TvDetailPage),
          },
        ],
      },

      {
        path: 'search',
        loadComponent: () =>
          import('./pages/search-page/search-page').then((m) => m.SearchPage),
      },
    ],
  },
] as Routes;
