import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { baseStyles, define, emit, icon } from './base';

/**
 * A search box with a magnifier and a clear button.
 *
 * @element ac-search-field
 * @fires input - Each time the text changes. Read `event.target.value`.
 * @fires search - When the person presses Enter.
 * @fires clear - When the clear button is pressed.
 */
export class AcSearchField extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    value: {},
    name: {},
    placeholder: {},
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare value: string;
  declare name: string | undefined;
  declare placeholder: string;
  /** lg = 48px tall, sm = 32px tall. Default "lg". */
  declare size: 'lg' | 'sm';
  declare disabled: boolean;

  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.value = '';
    this.placeholder = 'Search';
    this.size = 'lg';
    this.disabled = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }
      .box {
        display: flex;
        align-items: center;
        gap: var(--ac-space-10);
        box-sizing: border-box;
        width: 100%;
        height: 48px;
        padding: 0 calc(var(--ac-space-12) - var(--ac-border-width-default));
        background: var(--ac-color-surface-container-lowest);
        border: var(--ac-border-width-default) solid var(--ac-color-outline-strong);
        border-radius: var(--ac-radius-xs);
        font-family: var(--ac-font-family);
        transition:
          box-shadow 120ms ease,
          border-color 120ms ease;
      }
      .sm {
        height: 32px;
        gap: var(--ac-space-8);
        padding: 0 calc(var(--ac-space-8) - var(--ac-border-width-default));
      }
      .box:focus-within {
        border-color: var(--ac-color-primary);
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-primary-a40);
      }
      .disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .lead {
        display: inline-flex;
        color: var(--ac-color-on-surface-variant);
      }
      .input {
        flex: 1;
        min-width: 0;
        padding: 0;
        margin: 0;
        border: 0;
        outline: none;
        background: transparent;
        font: inherit;
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        color: var(--ac-color-on-surface);
      }
      .input::placeholder {
        color: var(--ac-color-on-surface-variant);
        opacity: 1;
      }
      .input::-webkit-search-cancel-button {
        display: none;
      }
      .clear {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: none;
        color: var(--ac-color-on-surface-variant);
        cursor: pointer;
        border-radius: var(--ac-radius-xs);
      }
      .clear:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-focus-ring);
      }
    `,
  ];

  protected updated() {
    this._internals?.setFormValue?.(this.disabled ? null : this.value);
  }
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  private _clear() {
    this.value = '';
    emit(this, 'clear');
    emit(this, 'input');
    this.focus();
  }

  render() {
    const px = this.size === 'sm' ? 16 : 24;
    return html`<div
      class="box ${this.size === 'sm' ? 'sm' : ''} ${this.disabled ? 'disabled' : ''}"
    >
      <span class="lead">${icon('search', px)}</span>
      <input
        class="input"
        type="search"
        .value=${live(this.value)}
        name=${ifDefined(this.name)}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        aria-label=${this.getAttribute('aria-label') ?? this.placeholder}
        @input=${(e: Event) => (this.value = (e.target as HTMLInputElement).value)}
        @keydown=${(e: KeyboardEvent) => e.key === 'Enter' && emit(this, 'search', this.value)}
      />
      ${
        this.value && !this.disabled
          ? html`<button
              class="clear"
              type="button"
              aria-label="Clear search"
              @click=${this._clear}
            >
              ${icon('x', px)}
            </button>`
          : ''
      }
    </div>`;
  }
}

define('ac-search-field', AcSearchField);

declare global {
  interface HTMLElementTagNameMap {
    'ac-search-field': AcSearchField;
  }
}
