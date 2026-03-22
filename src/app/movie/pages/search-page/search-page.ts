import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { FormField, disabled, form, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { MediaCard } from '../../components/media-card/media-card';
import { searchMultiResource, purnEmptyProperties } from '../../helpers';

@Component({
  selector: 'app-search-page',
  imports: [MediaCard, FormField, RouterLink],
  templateUrl: './search-page.html',
  styleUrl: './search-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchPage {
  readonly query = input<string>();
  readonly page = input<string>();

  private readonly params = computed(() => ({
    query: this.query() ?? '',
    page: this.page() ?? '',
  }));

  protected readonly resource = searchMultiResource(() =>
    purnEmptyProperties(this.params()),
  ).asReadonly();

  protected readonly currentPage = computed(() => +(this.page() ?? '1'));

  protected readonly totalPages = computed(() =>
    this.resource.hasValue() ? this.resource.value()!.total_pages : 1,
  );

  protected readonly totalResults = computed(() =>
    this.resource.hasValue() ? this.resource.value()!.total_results : 0,
  );

  protected readonly prevPage = computed(() =>
    this.currentPage() > 1 ? this.currentPage() - 1 : null,
  );

  protected readonly nextPage = computed(() =>
    this.currentPage() < this.totalPages() ? this.currentPage() + 1 : null,
  );

  // Signal-based Form — core requirement
  protected readonly searchForm = form(
    linkedSignal(() => ({ query: this.params().query }) as const),
    (path) => {
      disabled(path, () => this.resource.isLoading());
    },
  );

  private readonly router = inject(Router);

  protected onSearch(): void {
    submit(this.searchForm, async (f) => {
      void this.router.navigate([], {
        queryParams: purnEmptyProperties({ query: f().value().query, page: undefined }),
        replaceUrl: true,
      });
    });
  }

  protected clearSearch(): void {
    this.searchForm.query().value.set('');
    this.onSearch();
  }
}
