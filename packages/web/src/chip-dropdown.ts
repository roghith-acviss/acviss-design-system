import { css, html } from 'lit';
import { define, emit, icon } from './base';
import { AcMenuBase, itemsConverter, type MenuItem } from './menu';

/**
 * A chip that opens a small menu. It shows the chosen item as its text.
 *
 * @element ac-chip-dropdown
 * @slot - The text shown before anything is chosen.
 * @fires change - When an item is chosen. Read `event.target.value`.
 */
export class AcChipDropdown extends AcMenuBase {
  static properties = {
    ...AcMenuBase.properties,
    items: { converter: itemsConverter },
    value: {},
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  /** The menu items, `{ value, label }`. Also accepted as a JSON attribute. */
  declare items: MenuItem[];
  declare value: string;
  /** md = 32px tall, sm = 24px tall. Default "md". */
  declare size: 'md' | 'sm';
  declare disabled: boolean;

  constructor() {
    super();
    this.items = [];
    this.value = '';
    this.size = 'md';
    this.disabled = false;
  }

  static styles = [
    ...AcMenuBase.styles,
    css`
      :host {
        display: inline-block;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        box-sizing: border-box;
        height: var(--ac-size-control-sm);
        padding: 0 5px 0 var(--ac-space-8);
        gap: var(--ac-space-4);
        border: var(--ac-border-width-default) solid var(--ac-color-primary-a30);
        border-radius: var(--ac-radius-sm);
        background: var(--ac-color-primary-container);
        color: var(--ac-color-primary);
        font: inherit;
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        font-weight: var(--ac-text-body-md-weight-emphasized);
        white-space: nowrap;
        cursor: pointer;
        transition: box-shadow 120ms ease;
      }
      :host([size='sm']) .chip {
        height: 24px;
        padding: 0 3px 0 var(--ac-space-6);
        border-radius: var(--ac-radius-xs);
      }
      .chip:hover:not(:disabled) {
        box-shadow: var(--ac-shadow-down-md);
      }
      .chip:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-focus-ring);
      }
      .chip:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .caret {
        display: inline-flex;
      }
    `,
  ];

  protected _trigger() {
    return this.renderRoot.querySelector<HTMLElement>('.chip');
  }

  render() {
    const current = this.items.find((i) => i.value === this.value);
    const px = this.size === 'sm' ? 16 : 20;
    return html`<div class="anchor">
      <button
        type="button"
        class="chip"
        ?disabled=${this.disabled}
        aria-haspopup="menu"
        aria-expanded=${this._open ? 'true' : 'false'}
        aria-controls=${this._open ? this._menuId : ''}
        @click=${() => (this._open ? this._close(false) : (this._open = true))}
        @keydown=${this._triggerKey}
      >
        ${current ? current.label : html`<slot></slot>`}
        <span class="caret">${icon(this._open ? 'caretUp' : 'caretDown', px)}</span>
      </button>
      ${this._renderMenu(
        this.items,
        'Options',
        (v) => {
          this.value = v;
          emit(this, 'change');
        },
        this.value,
      )}
    </div>`;
  }
}

define('ac-chip-dropdown', AcChipDropdown);

declare global {
  interface HTMLElementTagNameMap {
    'ac-chip-dropdown': AcChipDropdown;
  }
}
