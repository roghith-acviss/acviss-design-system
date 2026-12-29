import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, icon } from './base';

const ITEMS = 'ac-sidebar-toggle, ac-sidebar-item, ac-sidebar-menu-item';

/**
 * The main app menu on the left. Wide (240px) shows icons and labels, narrow (80px) shows icons only.
 *
 * @element ac-sidebar
 * @slot header - Top area, usually a `ac-sidebar-toggle`.
 * @slot - Menu entries.
 * @slot footer - Bottom area.
 */
export class AcSidebar extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    label: {},
  };

  /** Wide (icons and labels) or narrow (icons only). Default true. */
  declare open: boolean;
  /** Accessible name of the navigation. Default "Main navigation". */
  declare label: string;

  constructor() {
    super();
    this.open = true;
    this.label = 'Main navigation';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        height: 100%;
        width: 240px;
        transition: width 160ms ease;
      }
      :host(:not([open])) {
        width: 80px;
      }
      .sidebar {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        height: 100%;
        min-height: 0;
        background: var(--ac-color-primary);
        color: var(--ac-color-on-primary);
        font-family: var(--ac-font-family);
        overflow: hidden;
      }
      .header {
        display: flex;
        align-items: center;
        height: 64px;
        flex-shrink: 0;
        border-bottom: var(--ac-border-width-default) solid var(--ac-color-primary-400);
      }
      .nav {
        display: flex;
        flex-direction: column;
        gap: var(--ac-space-16);
        padding: var(--ac-space-16) var(--ac-space-12);
        overflow-y: auto;
        flex: 1;
        scrollbar-width: thin;
        scrollbar-color: color-mix(in srgb, var(--ac-color-primary), var(--ac-color-white) 60%)
          transparent;
      }
      :host(:not([open])) .nav {
        align-items: center;
      }
      .footer {
        padding: var(--ac-space-12);
        flex-shrink: 0;
      }
    `,
  ];

  protected updated() {
    this._push();
  }
  private _push() {
    for (const el of this.querySelectorAll(ITEMS))
      (el as HTMLElement & { open: boolean }).open = this.open;
  }

  render() {
    return html`<aside class="sidebar">
      <div class="header"><slot name="header" @slotchange=${() => this._push()}></slot></div>
      <nav class="nav" aria-label=${this.label}>
        <slot @slotchange=${() => this._push()}></slot>
      </nav>
      <div class="footer"><slot name="footer"></slot></div>
    </aside>`;
  }
}

/**
 * The logo button that opens and closes the sidebar.
 *
 * @element ac-sidebar-toggle
 * @slot logo - The logo in the small square.
 * @slot - Text next to the logo, shown when the sidebar is open.
 */
export class AcSidebarToggle extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = { open: { type: Boolean, reflect: true } };
  declare open: boolean;
  constructor() {
    super();
    this.open = true;
  }
  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('slot')) this.slot = 'header';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        gap: var(--ac-space-10);
        height: 64px;
        width: 100%;
        padding: 0 var(--ac-space-16);
        margin: 0;
        border: 0;
        background: transparent;
        color: var(--ac-color-on-primary);
        font: inherit;
        cursor: pointer;
      }
      .toggle:hover {
        background: var(--ac-color-primary-600);
      }
      .toggle:focus-visible {
        outline: none;
        box-shadow: inset 0 0 0 3px var(--ac-color-focus-ring);
      }
      .logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        border: var(--ac-border-width-default) solid
          var(--ac-color-white-a40, rgb(255 255 255 / 0.4));
        border-radius: var(--ac-radius-xs);
      }
    `,
  ];

  render() {
    return html`<button
      class="toggle"
      type="button"
      aria-label=${this.open ? 'Collapse sidebar' : 'Expand sidebar'}
      aria-expanded=${this.open ? 'true' : 'false'}
    >
      <span class="logo"><slot name="logo"></slot></span>
      ${this.open ? html`<slot></slot>` : ''}
    </button>`;
  }
}

const itemStyles = css`
  :host {
    display: block;
    width: 100%;
  }
  .item {
    display: flex;
    align-items: center;
    gap: var(--ac-space-6);
    box-sizing: border-box;
    width: 100%;
    height: 48px;
    padding: 0 var(--ac-space-8);
    margin: 0;
    border: 0;
    border-radius: var(--ac-radius-xs);
    background: transparent;
    color: var(--ac-color-on-primary);
    font-family: var(--ac-font-family);
    font-size: var(--ac-text-body-md-size);
    line-height: var(--ac-text-body-md-line-height);
    font-weight: var(--ac-font-weight-regular);
    text-align: start;
    text-decoration: none;
    cursor: pointer;
  }
  :host(:not([open])) {
    width: 56px;
  }
  :host(:not([open])) .item {
    justify-content: center;
    padding: 0 var(--ac-space-12);
  }
  .item:hover:not([aria-current='page']) {
    /* One step darker than the bar so the white text keeps AA contrast (6.5:1). */
    background: var(--ac-color-primary-600);
    font-weight: var(--ac-font-weight-medium);
  }
  .item:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--ac-color-focus-ring);
  }
  .item[aria-current='page'] {
    background: var(--ac-color-surface-container-lowest);
    color: var(--ac-color-primary);
    font-weight: var(--ac-font-weight-medium);
  }
  .icon {
    display: inline-flex;
    flex-shrink: 0;
  }
  .label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu {
    display: inline-flex;
    flex-shrink: 0;
  }
`;

/**
 * One menu entry. Add `href` to make it a link, otherwise it is a button. When the sidebar is narrow only the icon shows.
 *
 * @element ac-sidebar-item
 * @slot icon - A 24px icon.
 */
export class AcSidebarItem extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    label: {},
    href: {},
    selected: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
  };
  declare label: string;
  declare href: string | undefined;
  declare selected: boolean;
  declare open: boolean;
  constructor() {
    super();
    this.label = '';
    this.selected = false;
    this.open = true;
  }
  static styles = [baseStyles, itemStyles];

  render() {
    const content = html`<span class="icon"><slot name="icon"></slot></span>${
        this.open ? html`<span class="label">${this.label}</span>` : ''
      }`;
    const current = this.selected ? 'page' : undefined;
    return this.href
      ? html`<a
          class="item"
          href=${this.href}
          aria-current=${ifDefined(current)}
          title=${ifDefined(this.open ? undefined : this.label)}
          aria-label=${ifDefined(this.open ? undefined : this.label)}
          >${content}</a
        >`
      : html`<button
          class="item"
          type="button"
          aria-current=${ifDefined(current)}
          title=${ifDefined(this.open ? undefined : this.label)}
          aria-label=${ifDefined(this.open ? undefined : this.label)}
        >
          ${content}
        </button>`;
  }
}

/**
 * An item that opens a sub menu. Shows three dots at the end.
 *
 * @element ac-sidebar-menu-item
 * @slot icon - A 24px icon.
 */
export class AcSidebarMenuItem extends AcSidebarItem {
  render() {
    return html`<button
      class="item"
      type="button"
      aria-haspopup="menu"
      aria-current=${ifDefined(this.selected ? 'page' : undefined)}
      aria-label=${ifDefined(this.open ? undefined : this.label)}
      title=${ifDefined(this.open ? undefined : this.label)}
    >
      <span class="icon"><slot name="icon"></slot></span>
      ${
        this.open
          ? html`<span class="label">${this.label}</span
              ><span class="menu">${icon('dotsThreeVertical', 24)}</span>`
          : ''
      }
    </button>`;
  }
}

/**
 * The rounded box that holds `ac-sidebar-sub-item` entries.
 *
 * @element ac-sidebar-sub-menu
 */
export class AcSidebarSubMenu extends LitElement {
  static properties = { label: {} };
  declare label: string | undefined;
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .sub {
        display: flex;
        flex-direction: column;
        gap: var(--ac-space-8);
        box-sizing: border-box;
        padding: var(--ac-space-12);
        border-radius: var(--ac-radius-sm);
        background: var(--ac-color-on-primary-container);
        border: var(--ac-border-width-default) solid
          color-mix(in srgb, var(--ac-color-primary), var(--ac-color-white) 30%);
      }
    `,
  ];
  render() {
    return html`<div class="sub" role="group" aria-label=${ifDefined(this.label)}>
      <slot></slot>
    </div>`;
  }
}

/**
 * One entry inside a sub menu.
 *
 * @element ac-sidebar-sub-item
 */
export class AcSidebarSubItem extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = { label: {}, selected: { type: Boolean, reflect: true } };
  declare label: string;
  declare selected: boolean;
  constructor() {
    super();
    this.label = '';
    this.selected = false;
  }
  static styles = [
    baseStyles,
    itemStyles,
    css`
      :host(:not([open])) {
        width: 100%;
      }
      :host(:not([open])) .item,
      .item {
        justify-content: flex-start;
        padding: 0 var(--ac-space-8) 0 var(--ac-space-14);
      }
      .item[aria-current='page'] {
        background: var(--ac-color-surface-container-lowest);
      }
    `,
  ];
  render() {
    return html`<button
      class="item"
      type="button"
      aria-current=${ifDefined(this.selected ? 'page' : undefined)}
    >
      <span class="label">${this.label}</span>
    </button>`;
  }
}

define('ac-sidebar', AcSidebar);
define('ac-sidebar-toggle', AcSidebarToggle);
define('ac-sidebar-item', AcSidebarItem);
define('ac-sidebar-menu-item', AcSidebarMenuItem);
define('ac-sidebar-sub-menu', AcSidebarSubMenu);
define('ac-sidebar-sub-item', AcSidebarSubItem);

declare global {
  interface HTMLElementTagNameMap {
    'ac-sidebar': AcSidebar;
    'ac-sidebar-toggle': AcSidebarToggle;
    'ac-sidebar-item': AcSidebarItem;
    'ac-sidebar-menu-item': AcSidebarMenuItem;
    'ac-sidebar-sub-menu': AcSidebarSubMenu;
    'ac-sidebar-sub-item': AcSidebarSubItem;
  }
}
