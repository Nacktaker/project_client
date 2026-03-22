import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie, TvShow } from '../../types';
import { getPosterUrl } from '../../helpers';

@Component({
  selector: 'app-media-card',
  imports: [RouterLink, SlicePipe],
  templateUrl: './media-card.html',
  styleUrl: './media-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaCard {
  readonly item = input.required<Movie | TvShow>();
  readonly mediaType = input.required<'movie' | 'tv'>();

  protected readonly title = computed(() => {
    const i = this.item();
    return 'title' in i ? i.title : i.name;
  });

  protected readonly date = computed(() => {
    const i = this.item();
    return 'release_date' in i ? i.release_date : i.first_air_date;
  });

  protected readonly posterUrl = computed(() => getPosterUrl(this.item().poster_path));

  protected readonly rating = computed(() =>
    Math.round(this.item().vote_average * 10),
  );

  protected readonly detailRoute = computed(() =>
    this.mediaType() === 'movie'
      ? ['/movies', this.item().id]
      : ['/tv', this.item().id],
  );
}
