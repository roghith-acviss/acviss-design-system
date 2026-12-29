# @acviss/react

The Acviss React component library: typed React components styled with the Acviss design tokens. Requires React 18 or newer.

## Install

> Not published yet. This package is not on npm, so the command below will not work.

```sh
npm install @acviss/react
```

## Use

```tsx
import '@acviss/react/styles.css'; // once, at the top of your app: tokens, text styles and the Nunito Sans font
import { Button } from '@acviss/react';

export function Example() {
  return <Button>Save</Button>;
}
```

`styles.css` already includes the tokens and the Nunito Sans font, so nothing else needs to be loaded.

### Next.js (App Router)

The components use React state, so they must run in the browser. Re-export them from one client file and import from that file:

```ts
// components/ui.ts
'use client';
export * from '@acviss/react';
```

## What is inside

Button, IconButton, Badge, Avatar, Chip, Alert, Overlay, TextField, TextArea, ChipInput, Checkbox, Radio, Toggle, SearchField, FileUpload, Tabs, Breadcrumbs, Sidebar, NumberStepper, Tooltip, Toast, Drawer, Select, MultiSelect, the dropdowns, AdvancedSearch, DatePicker, DateRangePicker, Table, Pagination and CarouselBanner. Every component and its props are typed.

Open Storybook (below) to see each one with its variants and states.

## Develop

```sh
pnpm --filter @acviss/react storybook   # live component workshop on http://localhost:6006
pnpm --filter @acviss/react test
```

Components are plain React + CSS Modules that read the `--ac-*` CSS variables from `@acviss/tokens`.
