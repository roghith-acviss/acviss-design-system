import { LitElement, css, html } from 'lit';
import { baseStyles, define } from './base';

export type BadgeType = 'neutral' | 'info' | 'warning' | 'success' | 'error';

/**
 * A small label that shows a status.
 *
 * @element ac-badge
 * @slot - The text.
 * @slot icon - An icon before the text.
 */
export class AcBadge extends LitElement {
  static properties = {
    type: { reflect: true },
  };

  /** Status colour. Default "neutral". */
  declare type: BadgeType;

  constructor() {
    super();
    this.type = 'neutral';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--ac-space-4);
        height: 32px;
        padding: 0 var(--ac-space-6);
        border: var(--ac-border-width-default) solid;
        border-radius: var(--ac-radius-sm);
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
        font-weight: var(--ac-text-body-md-weight-emphasized);
        white-space: nowrap;
      }
      ::slotted([slot='icon']) {
        display: inline-flex;
      }
      .neutral {
        background: var(--ac-color-surface-bright);
        border-color: var(--ac-color-black-a30);
        color: var(--ac-color-on-surface);
      }
      .info {
        background: var(--ac-color-info-container);
        border-color: var(--ac-color-info-a30);
        color: var(--ac-color-info);
      }
      .warning {
        background: var(--ac-color-warning-container);
        border-color: var(--ac-color-warning-a30);
        color: var(--ac-color-warning);
      }
      .success {
        background: var(--ac-color-success-container);
        border-color: var(--ac-color-success-a30);
        color: var(--ac-color-success);
      }
      .error {
        background: var(--ac-color-error-container);
        border-color: var(--ac-color-error-a30);
        color: var(--ac-color-error);
      }
    `,
  ];

  render() {
    return html`<span class="badge ${this.type}" part="badge"
      ><slot name="icon"></slot><slot></slot
    ></span>`;
  }
}

define('ac-badge', AcBadge);

declare global {
  interface HTMLElementTagNameMap {
    'ac-badge': AcBadge;
  }
}
