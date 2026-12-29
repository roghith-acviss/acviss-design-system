import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

function pageItems(page: number, count: number): (number | 'gap-start' | 'gap-end')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const out: (number | 'gap-start' | 'gap-end')[] = [1];
  const from = Math.max(2, page - 1);
  const to = Math.min(count - 1, page + 1);
  if (from > 2) out.push('gap-start');
  for (let p = from; p <= to; p++) out.push(p);
  if (to < count - 1) out.push('gap-end');
  out.push(count);
  return out;
}

/**
 * "Show [10] entries" on the left, Previous, page numbers and Next on the right.
 *
 * @element ac-pagination
 * @fires page-change - When a page is chosen. `event.detail` is the page number.
 * @fires page-size-change - When the page size is changed. `event.detail` is the size.
 */
export class AcPagination extends LitElement {
  static properties = {
    page: { type: Number, reflect: true },
    pageCount: { type: Number, attribute: 'page-count' },
    pageSize: { type: Number, attribute: 'page-size' },
    pageSizeOptions: {
      attribute: 'page-size-options',
      converter: {
        fromAttribute: (v: string | null) =>
          v
            ? v
                .split(',')
                .map((n) => Number(n.trim()))
                .filter((n) => n > 0)
            : undefined,
      },
    },
  };

  /** Current page, starting at 1. */
  declare page: number;
  declare pageCount: number;
  declare pageSize: number | undefined;
  /** For example "10,20,50". Shows the "Show [10] entries" picker when `page-size` is also set. */
  declare pageSizeOptions: number[] | undefined;

  constructor() {
    super();
    this.page = 1;
    this.pageCount = 1;
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('slot') && this.parentElement?.localName === 'ac-table')
      this.slot = 'pagination';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .pagination {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ac-space-24);
        padding: var(--ac-space-16);
        font-family: var(--ac-font-family);
        font-size: var(--ac-text-body-lg-size);
        color: var(--ac-color-on-surface);
      }
      .pageSize,
      .pages {
        display: flex;
        align-items: center;
        gap: var(--ac-space-12);
      }
      .pages {
        gap: var(--ac-space-8);
      }
      .pageButton,
      select {
        box-sizing: border-box;
        height: var(--ac-size-control-sm);
        border: var(--ac-border-width-default) solid var(--ac-color-outline-strong);
        border-radius: var(--ac-radius-xs);
        background: var(--ac-color-surface-container-lowest);
        font: inherit;
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        color: var(--ac-color-on-surface);
      }
      .pageButton {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ac-space-4);
        padding: 0 var(--ac-space-8);
        border-color: var(--ac-color-outline-2);
        cursor: pointer;
      }
      select {
        padding: 0 var(--ac-space-8);
        cursor: pointer;
      }
      .pageNumber {
        width: 32px;
        padding: 0;
      }
      .pageButton:hover:not(:disabled) {
        background: var(--ac-color-primary-a10);
      }
      .pageButton:focus-visible,
      select:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-focus-ring);
      }
      .pageButton:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .current,
      .current:hover:not(:disabled) {
        background: var(--ac-color-primary);
        border-color: var(--ac-color-primary);
        color: var(--ac-color-on-primary);
      }
      .gap {
        color: var(--ac-color-on-surface-variant);
      }
    `,
  ];

  private _go(p: number) {
    if (p < 1 || p > this.pageCount || p === this.page) return;
    this.page = p;
    emit(this, 'page-change', p);
  }

  render() {
    return html`<div class="pagination">
      <div class="pageSize">
        ${
          this.pageSizeOptions && this.pageSize !== undefined
            ? html`<span>Show</span>
                <select
                  aria-label="Rows per page"
                  @change=${(e: Event) => {
                    this.pageSize = Number((e.target as HTMLSelectElement).value);
                    emit(this, 'page-size-change', this.pageSize);
                  }}
                >
                  ${this.pageSizeOptions.map(
                    (n) => html`<option value=${n} ?selected=${n === this.pageSize}>${n}</option>`,
                  )}
                </select>
                <span>entries</span>`
            : ''
        }
      </div>
      <nav aria-label="Pagination" class="pages">
        <button
          class="pageButton"
          type="button"
          ?disabled=${this.page <= 1}
          @click=${() => this._go(this.page - 1)}
        >
          ${icon('caretLeft', 20)} Previous
        </button>
        ${pageItems(this.page, this.pageCount).map((item) =>
          typeof item === 'number'
            ? html`<button
                class="pageButton pageNumber ${item === this.page ? 'current' : ''}"
                type="button"
                aria-current=${item === this.page ? 'page' : 'false'}
                aria-label="Page ${item}"
                @click=${() => this._go(item)}
              >
                ${item}
              </button>`
            : html`<span class="gap" aria-hidden="true">…</span>`,
        )}
        <button
          class="pageButton"
          type="button"
          ?disabled=${this.page >= this.pageCount}
          @click=${() => this._go(this.page + 1)}
        >
          Next ${icon('caretRight', 20)}
        </button>
      </nav>
    </div>`;
  }
}

define('ac-pagination', AcPagination);

declare global {
  interface HTMLElementTagNameMap {
    'ac-pagination': AcPagination;
  }
}
