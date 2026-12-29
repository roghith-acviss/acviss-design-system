import { css, html, type TemplateResult } from 'lit';

/** The label, bordered box and supporting text that every text-like Acviss field shares. */
export const fieldStyles = css`
  :host {
    display: block;
    width: 100%;
  }
  .root {
    display: flex;
    flex-direction: column;
    gap: var(--ac-space-4);
    width: 100%;
    font-family: var(--ac-font-family);
  }
  .label {
    font-size: var(--ac-text-body-md-size);
    line-height: var(--ac-text-body-md-line-height);
    font-weight: var(--ac-font-weight-medium);
    color: var(--ac-color-on-surface);
  }
  .required {
    margin-inline-start: 1px;
  }
  .supporting {
    margin: 0;
    font-size: var(--ac-text-body-sm-size);
    line-height: var(--ac-text-body-sm-line-height);
    color: var(--ac-color-on-surface-variant);
  }
  .error .supporting {
    color: var(--ac-color-error);
  }
  /* 48px tall: the 1px border is inside the box, as in Figma (12 + 24 + 12). */
  .box {
    display: flex;
    align-items: center;
    gap: var(--ac-space-10);
    width: 100%;
    min-height: 48px;
    box-sizing: border-box;
    padding: calc(var(--ac-space-12) - var(--ac-border-width-default))
      calc(var(--ac-space-10) - var(--ac-border-width-default));
    background: var(--ac-color-surface-container-lowest);
    border: var(--ac-border-width-default) solid var(--ac-color-outline-strong);
    border-radius: var(--ac-radius-xs);
    transition:
      box-shadow 120ms ease,
      border-color 120ms ease;
  }
  .box:focus-within {
    border-color: var(--ac-color-primary);
    box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-primary-a40);
  }
  .error .box {
    background: var(--ac-color-error-container);
    border-color: var(--ac-color-error);
  }
  .error .box:focus-within {
    box-shadow: 0 0 0 var(--ac-border-width-focus-ring) var(--ac-color-error-a40);
  }
  .disabled .box {
    cursor: not-allowed;
    background-image: linear-gradient(var(--ac-color-black-a4), var(--ac-color-black-a4));
  }
  .disabled .box > * {
    opacity: 0.6;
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
  .input:disabled {
    cursor: not-allowed;
  }
  .icon {
    display: inline-flex;
    flex-shrink: 0;
    color: var(--ac-color-on-surface-variant);
  }
`;

export function fieldLabel(id: string, label?: string, required?: boolean): TemplateResult | '' {
  return label
    ? html`<div>
        <label for=${id} class="label"
          >${label}${required ? html`<span class="required" aria-hidden="true">*</span>` : ''}</label
        >
      </div>`
    : '';
}

export function fieldSupporting(id: string, text?: string): TemplateResult | '' {
  return text ? html`<p id="${id}-supporting" class="supporting">${text}</p>` : '';
}
