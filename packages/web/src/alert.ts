import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon, type IconName } from './base';

export type AlertStatus = 'neutral' | 'success' | 'warning' | 'error' | 'info';

/**
 * A message that needs attention.
 *
 * @element ac-alert
 * @slot - The message.
 * @slot actions - Buttons or links shown under the message.
 * @fires ac-close - When the close icon is clicked. The alert stays until you remove it.
 */
export class AcAlert extends LitElement {
  static properties = {
    status: { reflect: true },
    type: { reflect: true },
    iconPosition: { attribute: 'icon-position', reflect: true },
    heading: {},
    dismissible: { type: Boolean, reflect: true },
    closeLabel: { attribute: 'close-label' },
  };

  declare status: AlertStatus;
  /** "tonal" (light, with a coloured stripe) or "filled" (solid colour). Default "tonal". */
  declare type: 'tonal' | 'filled';
  /** Icon "left" of the text, or "top" above it. Default "left". */
  declare iconPosition: 'left' | 'top';
  /** Bold first line. */
  declare heading: string | undefined;
  /** Shows a close icon. */
  declare dismissible: boolean;
  /** Accessible name of the close icon. Default "Close". */
  declare closeLabel: string;

  constructor() {
    super();
    this.status = 'neutral';
    this.type = 'tonal';
    this.iconPosition = 'left';
    this.dismissible = false;
    this.closeLabel = 'Close';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .root {
        display: flex;
        width: 100%;
        overflow: hidden;
        border-radius: var(--ac-radius-xs);
        font-family: var(--ac-font-family);
      }
      .stripe {
        width: 4px;
        flex-shrink: 0;
      }
      .body {
        display: flex;
        flex: 1;
        gap: var(--ac-space-12);
        padding: var(--ac-space-20);
        min-width: 0;
      }
      .top .body {
        flex-direction: column;
        gap: var(--ac-space-4);
      }
      .top .head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .content {
        display: flex;
        flex-direction: column;
        gap: var(--ac-space-4);
        flex: 1;
        min-width: 0;
      }
      .heading {
        font-size: var(--ac-text-title-md-size);
        line-height: var(--ac-text-title-md-line-height);
        font-weight: var(--ac-text-title-md-weight);
        margin: 0;
      }
      .message {
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        margin: 0;
      }
      .actions {
        display: flex;
        gap: var(--ac-space-12);
        margin-top: var(--ac-space-12);
      }
      .actions.empty {
        display: none;
      }
      .icon {
        display: inline-flex;
        flex-shrink: 0;
      }
      .close {
        display: inline-flex;
        flex-shrink: 0;
        align-self: flex-start;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: inherit;
        border-radius: var(--ac-radius-xs);
      }
      .close:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-focus-ring);
      }
      .tonal {
        border: var(--ac-border-width-default) solid var(--ac-color-outline-1);
        color: var(--ac-color-on-surface);
      }
      .tonal .message {
        color: var(--ac-color-on-surface-variant);
      }
      .tonal.neutral {
        background: var(--ac-color-surface);
      }
      .tonal.neutral .stripe {
        background: var(--ac-color-on-surface);
      }
      .tonal.neutral .icon {
        color: var(--ac-color-on-surface);
      }
      .tonal.success {
        background: var(--ac-color-success-container);
      }
      .tonal.success .icon {
        color: var(--ac-color-success);
      }
      .tonal.success .stripe {
        background: var(--ac-color-success);
      }
      .tonal.warning {
        background: var(--ac-color-warning-container);
      }
      .tonal.warning .icon {
        color: var(--ac-color-on-warning-container);
      }
      .tonal.warning .stripe {
        background: var(--ac-color-warning);
      }
      .tonal.error {
        background: var(--ac-color-error-container);
      }
      .tonal.error .icon {
        color: var(--ac-color-error);
      }
      .tonal.error .stripe {
        background: var(--ac-color-error);
      }
      .tonal.info {
        background: var(--ac-color-info-container);
      }
      .tonal.info .icon {
        color: var(--ac-color-info);
      }
      .tonal.info .stripe {
        background: var(--ac-color-info);
      }
      .filled .stripe {
        display: none;
      }
      .filled.neutral {
        background: var(--ac-color-on-surface);
        color: var(--ac-color-surface-container-lowest);
      }
      .filled.success {
        background: var(--ac-color-success);
        color: var(--ac-color-on-success);
      }
      .filled.warning {
        background: var(--ac-color-warning);
        color: var(--ac-color-on-warning);
      }
      .filled.error {
        background: var(--ac-color-error);
        color: var(--ac-color-on-error);
      }
      .filled.info {
        background: var(--ac-color-info);
        color: var(--ac-color-on-info);
      }
    `,
  ];

  private _hasActions = false;

  private _onActions(e: Event) {
    const has = (e.target as HTMLSlotElement).assignedNodes().length > 0;
    if (has !== this._hasActions) {
      this._hasActions = has;
      this.requestUpdate();
    }
  }

  render() {
    const urgent = this.status === 'error' || this.status === 'warning';
    const name: IconName = this.status;
    const ic = html`<span class="icon">${icon(name, 24)}</span>`;
    const text = html`<span class="content">
      ${this.heading ? html`<p class="heading">${this.heading}</p>` : ''}
      <p class="message"><slot></slot></p>
      <span class="actions ${this._hasActions ? '' : 'empty'}"
        ><slot name="actions" @slotchange=${this._onActions}></slot
      ></span>
    </span>`;
    const close = this.dismissible
      ? html`<button
          type="button"
          class="close"
          aria-label=${this.closeLabel}
          @click=${() => emit(this, 'ac-close')}
        >
          ${icon('x', 24)}
        </button>`
      : '';
    return html`<div
      role=${urgent ? 'alert' : 'status'}
      class="root ${this.type} ${this.status} ${this.iconPosition === 'top' ? 'top' : ''}"
    >
      <span class="stripe"></span>
      ${
        this.iconPosition === 'top'
          ? html`<div class="body">
              <span class="head">${ic}${close}</span>
              ${text}
            </div>`
          : html`<div class="body">${ic}${text}${close}</div>`
      }
    </div>`;
  }
}

define('ac-alert', AcAlert);

declare global {
  interface HTMLElementTagNameMap {
    'ac-alert': AcAlert;
  }
}
