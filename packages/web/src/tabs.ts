import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit } from './base';

/**
 * Tabs that switch between panels. Arrow keys move between tabs.
 *
 * @element ac-tabs
 * @slot - `ac-tab` elements first, then `ac-tab-panel` elements.
 * @fires change - When another tab is chosen. Read `event.target.value`.
 */
export class AcTabs extends LitElement {
  static properties = {
    value: { reflect: true },
    type: { reflect: true },
    size: { reflect: true },
    expand: { type: Boolean, reflect: true },
    label: {},
  };

  declare value: string;
  /** underline, tonal or filled. Default "underline". */
  declare type: 'underline' | 'tonal' | 'filled';
  /** lg = 56px tall, sm = 40px tall. Default "lg". */
  declare size: 'lg' | 'sm';
  /** Tabs share the full width. */
  declare expand: boolean;
  declare label: string | undefined;

  constructor() {
    super();
    this.value = '';
    this.type = 'underline';
    this.size = 'lg';
    this.expand = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .list {
        display: flex;
        font-family: var(--ac-font-family);
      }
      :host([type='tonal']) .list,
      :host([type='filled']) .list {
        gap: var(--ac-space-4);
      }
      :host(:not([type='tonal']):not([type='filled'])) .list {
        border-bottom: 2px solid var(--ac-color-outline-3);
      }
    `,
  ];

  private get _tabs(): AcTab[] {
    return [...this.querySelectorAll('ac-tab')] as AcTab[];
  }
  private get _panels(): AcTabPanel[] {
    return [...this.querySelectorAll('ac-tab-panel')] as AcTabPanel[];
  }

  protected willUpdate() {
    this._sync();
  }
  private _sync() {
    const tabs = this._tabs;
    if (!this.value) {
      const first = tabs.find((t) => !t.disabled);
      if (first) this.value = first.value;
    }
    for (const t of tabs) {
      t.selected = t.value === this.value;
      t.type = this.type;
      t.size = this.size;
      t.expand = this.expand;
      t.requestUpdate();
    }
    for (const p of this._panels) {
      p.hidden = p.value !== this.value;
      p.labelledBy = tabs.find((t) => t.value === p.value)?.tabId ?? '';
      p.requestUpdate();
    }
  }

  private _select(t: AcTab) {
    if (t.disabled || t.value === this.value) return;
    this.value = t.value;
    this._sync();
    emit(this, 'change');
  }

  private _onClick(e: Event) {
    const t = (e.target as Element).closest('ac-tab') as AcTab | null;
    if (t) this._select(t);
  }

  private _onKey(e: KeyboardEvent) {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const list = this._tabs.filter((t) => !t.disabled);
    const at = list.findIndex((t) => t.matches(':focus-within') || t === document.activeElement);
    if (at < 0) return;
    e.preventDefault();
    const rtl = getComputedStyle(this).direction === 'rtl';
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
    const i =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? list.length - 1
          : (at + (e.key === fwd ? 1 : -1) + list.length) % list.length;
    const next = list[i];
    if (!next) return;
    next.focus();
    this._select(next);
  }

  render() {
    return html`<div
        class="list"
        role="tablist"
        aria-label=${this.label ?? ''}
        @click=${this._onClick}
        @keydown=${this._onKey}
      >
        <slot name="tab" @slotchange=${() => this.requestUpdate()}></slot>
      </div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>`;
  }
}

let uid = 0;

/**
 * One tab. Put it inside `ac-tabs`.
 *
 * @element ac-tab
 * @slot - The label.
 */
export class AcTab extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    value: {},
    badge: {},
    disabled: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    type: { reflect: true },
    size: { reflect: true },
    expand: { type: Boolean, reflect: true },
  };

  declare value: string;
  /** A small number shown after the label. */
  declare badge: string | undefined;
  declare disabled: boolean;
  declare selected: boolean;
  declare type: 'underline' | 'tonal' | 'filled';
  declare size: 'lg' | 'sm';
  declare expand: boolean;
  readonly tabId = `ac-tab-${++uid}`;

  constructor() {
    super();
    this.value = '';
    this.disabled = false;
    this.selected = false;
    this.type = 'underline';
    this.size = 'lg';
    this.expand = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.slot = 'tab';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      :host([expand]) {
        flex: 1;
      }
      .tab {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ac-space-6);
        box-sizing: border-box;
        width: 100%;
        margin: 0;
        border: 0;
        background: transparent;
        font-family: var(--ac-font-family);
        color: var(--ac-color-on-surface-variant);
        font-weight: var(--ac-font-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 120ms ease;
      }
      .lg {
        height: 56px;
        padding: 0 var(--ac-space-12);
        font-size: var(--ac-text-title-md-size);
        line-height: var(--ac-text-title-md-line-height);
      }
      .sm {
        height: 40px;
        padding: 0 var(--ac-space-10);
        font-size: var(--ac-text-body-md-size);
        line-height: var(--ac-text-body-md-line-height);
      }
      .selected {
        font-weight: var(--ac-font-weight-semibold);
      }
      .tab:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .tab:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--ac-color-primary-a40);
        border-radius: var(--ac-radius-xs);
      }
      .underline {
        margin-bottom: -2px;
        border-bottom: 2px solid transparent;
      }
      .underline.selected {
        color: var(--ac-color-primary);
        border-bottom-color: var(--ac-color-primary);
      }
      .underline:hover:not(:disabled):not(.selected) {
        background: var(--ac-color-surface-container-high);
      }
      .underline:active:not(:disabled):not(.selected) {
        background: var(--ac-color-control-track);
      }
      .tonal,
      .filled {
        border: var(--ac-border-width-default) solid var(--ac-color-primary);
        border-radius: var(--ac-radius-xs);
      }
      .tonal.selected {
        background: var(--ac-color-primary-container);
        color: var(--ac-color-primary);
      }
      .tonal:hover:not(:disabled):not(.selected),
      .filled:hover:not(:disabled):not(.selected) {
        background: var(--ac-color-primary-container);
      }
      .filled {
        background: var(--ac-color-surface-container-lowest);
      }
      .filled.selected {
        background: var(--ac-color-primary);
        color: var(--ac-color-on-primary);
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 18px;
        padding: 0 var(--ac-space-4);
        border-radius: var(--ac-radius-full);
        background: var(--ac-color-primary);
        color: var(--ac-color-on-primary);
        font-size: var(--ac-text-body-sm-size);
        line-height: 18px;
        font-weight: var(--ac-font-weight-regular);
      }
      .filled.selected .badge {
        background: var(--ac-color-on-primary);
        color: var(--ac-color-primary);
      }
    `,
  ];

  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('button')?.focus(options);
  }

  render() {
    return html`<button
      class="tab ${this.size} ${this.type} ${this.selected ? 'selected' : ''}"
      id=${this.tabId}
      type="button"
      role="tab"
      aria-selected=${this.selected ? 'true' : 'false'}
      tabindex=${this.selected ? 0 : -1}
      ?disabled=${this.disabled}
    >
      <slot></slot>${this.badge !== undefined ? html`<span class="badge">${this.badge}</span>` : ''}
    </button>`;
  }
}

/**
 * The content for one tab.
 *
 * @element ac-tab-panel
 * @slot - The content.
 */
export class AcTabPanel extends LitElement {
  static properties = { value: {}, labelledBy: { state: true } };
  declare value: string;
  declare labelledBy: string;

  constructor() {
    super();
    this.value = '';
    this.labelledBy = '';
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        outline: none;
      }
      :host(:focus-visible) {
        box-shadow: 0 0 0 2px var(--ac-color-primary-a40);
        border-radius: var(--ac-radius-xs);
      }
    `,
  ];

  protected updated() {
    if (this.labelledBy) this.setAttribute('aria-labelledby', this.labelledBy);
    this.tabIndex = this.hidden ? -1 : 0;
  }

  render() {
    return html`<slot></slot>`;
  }
}

define('ac-tabs', AcTabs);
define('ac-tab', AcTab);
define('ac-tab-panel', AcTabPanel);

declare global {
  interface HTMLElementTagNameMap {
    'ac-tabs': AcTabs;
    'ac-tab': AcTab;
    'ac-tab-panel': AcTabPanel;
  }
}
