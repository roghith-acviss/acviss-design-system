import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

/**
 * A small label that can be pressed or removed.
 *
 * @element ac-chip
 * @slot - The text.
 * @slot leading - An icon before the text.
 * @fires remove - When the remove button is pressed. Only fires if `removable` is set.
 */
export class AcChip extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    size: { reflect: true },
    removable: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  /** md = 32px tall, sm = 24px tall. Default "md". */
  declare size: 'md' | 'sm';
  declare removable: boolean;
  declare disabled: boolean;

  constructor() {
    super();
    this.size = 'md';
    this.removable = false;
    this.disabled = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .root {
        display: inline-flex;
        align-items: center;
        box-sizing: border-box;
        height: 32px;
        padding: 0 5px;
        gap: var(--ac-space-8);
        border: var(--ac-border-width-default) solid var(--ac-color-primary-a30);
        border-radius: var(--ac-radius-sm);
        background: var(--ac-color-primary-container);
        color: var(--ac-color-primary);
        font-family: var(--ac-font-family);
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        font-weight: var(--ac-text-body-md-weight-emphasized);
        white-space: nowrap;
        transition: box-shadow 120ms ease;
      }
      .sm {
        height: 24px;
        padding: 0 3px;
        border-radius: var(--ac-radius-xs);
      }
      .root:hover:not(.disabled) {
        box-shadow: var(--ac-shadow-down-md);
      }
      .root:focus-within {
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-focus-ring);
      }
      .removable {
        color: var(--ac-color-on-surface);
      }
      .disabled {
        opacity: 0.6;
      }
      .text {
        display: inline-flex;
        align-items: center;
        gap: var(--ac-space-4);
      }
      ::slotted([slot='leading']) {
        display: inline-flex;
        color: var(--ac-color-primary);
      }
      .close {
        display: inline-flex;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        color: var(--ac-color-primary);
        cursor: pointer;
      }
      .close:focus-visible {
        outline: none;
      }
      .close:disabled {
        cursor: not-allowed;
      }
    `,
  ];

  render() {
    const px = this.size === 'sm' ? 16 : 20;
    return html`<span
      class="root ${this.size === 'sm' ? 'sm' : ''} ${this.removable ? 'removable' : ''} ${this.disabled ? 'disabled' : ''}"
    >
      <span class="text"><slot name="leading"></slot><slot></slot></span>
      ${
        this.removable
          ? html`<button
              class="close"
              type="button"
              aria-label="Remove"
              ?disabled=${this.disabled}
              @click=${() => emit(this, 'remove')}
            >
              ${icon('x', px)}
            </button>`
          : ''
      }
    </span>`;
  }
}

define('ac-chip', AcChip);

declare global {
  interface HTMLElementTagNameMap {
    'ac-chip': AcChip;
  }
}
