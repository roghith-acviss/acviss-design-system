# @acviss/web

Acviss components as web components. Use the same buttons, fields and alerts in plain HTML, Vue, Angular, or anything else that runs in a browser.

Status: beta. Thirty-six components: Button, Text field, Text area, Search field, Number stepper, Select and Multi select, Radio, Checkbox, Toggle, Chip, Chip input, Badge, Alert, Tabs, Breadcrumbs, Sidebar, Table with Toolbar and Pagination, Carousel banner, Tooltip, Toast, Drawer, Button dropdown, Date picker and Date field, File upload, Country select, Phone input, Avatar (with Labelled avatar and Avatar group), Indicator badge, Chip dropdown, Checkbox dropdown, Advanced search, Column visibility, Nested select, Overlay and Table image. The Date picker picks one date; picking a range is React only for now.

## Install

> Not published yet. This package is not on npm, so the command below will not work.

```bash
npm install @acviss/web
```

## Use

```js
import '@acviss/web';
import '@acviss/web/styles.css';
import '@acviss/web/font.css';
```

```html
<ac-button variant="filled">Save</ac-button>
<ac-text-field label="Email" type="email" required></ac-text-field>
<ac-checkbox>Accept terms</ac-checkbox>
<ac-select label="Fruit">
  <ac-option value="a">Apple</ac-option>
  <ac-option value="p">Pear</ac-option>
</ac-select>
<ac-radio-group label="Plan" value="free">
  <ac-radio value="free">Free</ac-radio>
  <ac-radio value="pro">Pro</ac-radio>
</ac-radio-group>
<ac-tabs value="a">
  <ac-tab value="a">Overview</ac-tab>
  <ac-tab value="b">Activity</ac-tab>
  <ac-tab-panel value="a">First</ac-tab-panel>
  <ac-tab-panel value="b">Second</ac-tab-panel>
</ac-tabs>
<ac-tooltip content="Save your work"><ac-button>Save</ac-button></ac-tooltip>
<ac-date-field label="Start date" value="2025-03-05"></ac-date-field>
<ac-phone-input country="IN"></ac-phone-input>
<ac-drawer heading="Filters" open>Content</ac-drawer>
```

Toasts are shown from code:

```js
import { showToast } from '@acviss/web';
showToast({ message: 'Saved', status: 'success' });
```

No build step? Load one file instead:

```html
<link rel="stylesheet" href="node_modules/@acviss/web/dist/styles.css" />
<script type="module" src="node_modules/@acviss/web/dist/standalone/acviss-web.js"></script>
```

## Vue

```ts
import vue from '@vitejs/plugin-vue';
import { isAcvissElement } from '@acviss/web/vue';

export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: isAcvissElement } } })],
};
```

## Angular

Add `CUSTOM_ELEMENTS_SCHEMA` to the component (or module) that uses the tags, and import `@acviss/web` once in `main.ts`.

Full guide: the Acviss docs, Get started, Vue, Angular and web components.

See LICENSE.

## Tables and breadcrumbs

`ac-table`, `ac-breadcrumbs` and the tab labels take lists, so set them from JavaScript:

```js
const table = document.querySelector('ac-table');
table.columns = [{ key: 'name', header: 'Name', sortable: true }];
table.rows = [{ id: '1', name: 'Ada' }];
table.addEventListener('sort-change', (e) => console.log(e.detail));

document.querySelector('ac-breadcrumbs').items = [{ label: 'Home', href: '/' }, { label: 'Now' }];
```
