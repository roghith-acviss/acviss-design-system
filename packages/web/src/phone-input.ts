import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit, icon } from './base';
import { fieldStyles, fieldLabel, fieldSupporting } from './field';
import { COUNTRIES, FLAG_IMAGES, type Country } from './countries';

let uid = 0;

/**
 * A phone number field. A country picker on the left sets the calling code, and the number is typed on the right.
 * `value` is the number without the calling code. `country` is the two letter code.
 *
 * @element ac-phone-input
 * @fires input - Each time the number changes. Read `event.target.value`.
 * @fires country-change - When another country is chosen. Read `event.target.country`.
 */
export class AcPhoneInput extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    placeholder: {},
    name: {},
    value: {},
    country: {},
    countries: { attribute: false },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    _open: { state: true },
    _active: { state: true },
  };
  declare label: string;
  declare supportingText: string | undefined;
  declare placeholder: string;
  declare name: string | undefined;
  declare value: string;
  declare country: string;
  declare countries: Country[];
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;
  declare _open: boolean;
  declare _active: number;

  private _id = `ac-ph-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();
  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  constructor() {
    super();
    this.label = 'Mobile number';
    this.placeholder = 'Enter your mobile number';
    this.value = '';
    this.country = 'IN';
    this.countries = COUNTRIES;
    this.required = false;
    this.disabled = false;
    this.error = false;
    this._open = false;
    this._active = 0;
  }

  static styles = [
    baseStyles,
    fieldStyles,
    css`
      .anchor {
        position: relative;
      }
      .box {
        gap: var(--ac-space-8);
        padding-inline-start: calc(var(--ac-space-8) - var(--ac-border-width-default));
      }
      .code {
        display: inline-flex;
        align-items: center;
        gap: var(--ac-space-6);
        flex-shrink: 0;
        min-height: 24px;
        padding: 0 var(--ac-space-8) 0 var(--ac-space-6);
        margin: 0;
        border: 0;
        border-inline-end: var(--ac-border-width-default) solid var(--ac-color-outline-2);
        border-radius: 0;
        background: transparent;
        font: inherit;
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        color: var(--ac-color-on-surface);
        cursor: pointer;
      }
      .code .caret {
        display: inline-flex;
        color: var(--ac-color-primary);
      }
      .code:disabled {
        cursor: not-allowed;
      }
      .code:focus-visible {
        outline: 2px solid var(--ac-color-primary);
        outline-offset: 2px;
        border-radius: var(--ac-radius-xs);
      }
      .flag {
        width: 24px;
        height: 16px;
        border-radius: 2px;
        object-fit: cover;
        flex-shrink: 0;
      }
      .list {
        position: absolute;
        z-index: 10;
        inset-inline: 0;
        top: calc(100% + var(--ac-space-4));
        margin: 0;
        padding: 0;
        list-style: none;
        max-height: 288px;
        overflow: auto;
        background: var(--ac-color-surface-container-lowest);
        border-radius: var(--ac-radius-xs);
        box-shadow: var(--ac-shadow-down-lg);
      }
      .opt {
        display: flex;
        align-items: center;
        gap: var(--ac-space-10);
        min-height: 48px;
        padding: 0 var(--ac-space-10);
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        color: var(--ac-color-on-surface);
        cursor: pointer;
        box-shadow: inset 0 -1px 0 var(--ac-color-outline-2);
      }
      .opt:last-child {
        box-shadow: none;
      }
      .opt.active {
        background: var(--ac-color-primary-a10);
      }
      .opt[aria-selected='true'] {
        background: var(--ac-color-primary-container);
        color: var(--ac-color-primary);
      }
      .dial {
        flex-shrink: 0;
        width: 52px;
        color: var(--ac-color-on-surface-variant);
      }
      .name {
        flex: 1;
        min-width: 0;
        padding-inline-start: var(--ac-space-12);
        border-inline-start: var(--ac-border-width-default) solid var(--ac-color-outline-2);
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc);
  }
  disconnectedCallback() {
    document.removeEventListener('pointerdown', this._onDoc);
    super.disconnectedCallback();
  }

  private get _current(): Country | undefined {
    return this.countries.find((c) => c.code === this.country) ?? this.countries[0];
  }
  protected updated() {
    const c = this._current;
    this._internals?.setFormValue?.(
      this.disabled || !this.value ? null : `${c?.dial ?? ''}${this.value}`,
    );
  }
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector<HTMLElement>('input')?.focus(options);
  }

  private _choose(c: Country) {
    this.country = c.code;
    this._open = false;
    emit(this, 'country-change');
  }
  private _openList() {
    this._active = Math.max(
      0,
      this.countries.findIndex((c) => c.code === this._current?.code),
    );
    this._open = true;
  }
  private _key(e: KeyboardEvent) {
    const n = this.countries.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!this._open) this._openList();
      else this._active = (this._active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
    } else if (e.key === 'Enter' && this._open) {
      e.preventDefault();
      const c = this.countries[this._active];
      if (c) this._choose(c);
    } else if (e.key === 'Escape' && this._open) {
      e.stopPropagation();
      this._open = false;
    } else if (e.key === 'Tab') this._open = false;
  }

  render() {
    const id = this._id;
    const cur = this._current;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${fieldLabel(id, this.label, this.required)}
      <div class="anchor">
        <div class="box">
          <button
            type="button"
            class="code"
            ?disabled=${this.disabled}
            aria-haspopup="listbox"
            aria-expanded=${this._open ? 'true' : 'false'}
            aria-controls=${ifDefined(this._open ? `${id}-countries` : undefined)}
            aria-label="Country calling code, ${cur?.name ?? ''} ${cur?.dial ?? ''}"
            aria-activedescendant=${ifDefined(this._open ? `${id}-c-${this._active}` : undefined)}
            @click=${() => (this._open ? (this._open = false) : this._openList())}
            @keydown=${this._key}
          >
            ${cur ? html`<img class="flag" src=${FLAG_IMAGES[cur.code] ?? ''} alt="" />` : ''}
            <span>${cur?.dial}</span>
            <span class="caret">${icon(this._open ? 'caretUp' : 'caretDown', 20)}</span>
          </button>
          <input
            id=${id}
            class="input"
            type="tel"
            inputmode="tel"
            autocomplete="tel-national"
            .value=${this.value}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-invalid=${this.error ? 'true' : 'false'}
            aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
            @input=${(e: Event) => {
              this.value = (e.target as HTMLInputElement).value;
              emit(this, 'input');
            }}
          />
        </div>
        ${
          this._open
            ? html`<ul class="list" id="${id}-countries" role="listbox" aria-label="Countries">
                ${this.countries.map(
                  (c, i) =>
                    html`<li
                      id="${id}-c-${i}"
                      role="option"
                      class="opt ${i === this._active ? 'active' : ''}"
                      aria-selected=${c.code === cur?.code ? 'true' : 'false'}
                      @pointermove=${() => (this._active = i)}
                      @pointerdown=${(e: Event) => e.preventDefault()}
                      @click=${() => this._choose(c)}
                    >
                      <img class="flag" src=${FLAG_IMAGES[c.code] ?? ''} alt="" />
                      <span class="dial">${c.dial}</span>
                      <span class="name">${c.name}</span>
                    </li>`,
                )}
              </ul>`
            : ''
        }
      </div>
      ${fieldSupporting(id, this.supportingText)}
    </div>`;
  }
}

define('ac-phone-input', AcPhoneInput);

declare global {
  interface HTMLElementTagNameMap {
    'ac-phone-input': AcPhoneInput;
  }
}
