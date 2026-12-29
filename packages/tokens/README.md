# @acviss/tokens

The design tokens of the Acviss Design System: colour, typography, spacing, corner radius, elevation and grids. They are generated from `src/tokens.json`, which mirrors the Figma file variable for variable.

## Use in CSS

```css
@import '@acviss/tokens/tokens.css';
@import '@acviss/tokens/utilities.css';

.card {
  background: var(--ac-color-surface-container-lowest);
  border-radius: var(--ac-radius-md);
  box-shadow: var(--ac-shadow-down-sm);
  padding: var(--ac-space-16);
}
```

Text styles are ready-made classes: `ac-text-body-md`, `ac-text-heading-lg`, and so on. Add `-emphasized` (for example `ac-text-body-md-emphasized`) for the heavier weight.

## Use in JavaScript or TypeScript

```ts
import { tokens, cssVars } from '@acviss/tokens';

tokens.semantic.color.primary; // "#007afe" (resolved value)
cssVars.semantic.color.primary; // "var(--ac-color-primary)"
```

## Naming

The CSS variable name is the token path without the `primitive` or `semantic` tier, joined with `-` and prefixed with `px`: `primitive.color.primary.500` becomes `--ac-color-primary-500`.

## Build and test

```sh
pnpm --filter @acviss/tokens build   # writes dist/ and preview/index.html
pnpm --filter @acviss/tokens test    # builds, then runs the checks
```

Open `preview/index.html` (double-click it) to see every token drawn with its real CSS variable.

## Editing tokens

Change `src/tokens.json` only when the Figma variable changes too, then rebuild. The `$extensions.acviss.figma` field of each token records its Figma variable name.
