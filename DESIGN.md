# Acviss Design System

> How Acviss looks and behaves, in one file. Written for designers, developers and AI coding tools.
> Generated from the source by `apps/site/scripts/gen-design.mjs`. Do not edit by hand: change the tokens, the docs or the script, then rebuild.

Acviss is a design system with a Figma library and matching code. The tokens, components and icons are the same in both, so designers and developers build from one source.

|               |                                                                   |
| ------------- | ----------------------------------------------------------------- |
| Version       | 0.4.0                                                             |
| Documentation | https://roghith002.github.io/acviss-design-system/docs/           |
| Figma library | Not published yet                                                 |
| Source code   | https://github.com/Roghith002/acviss-design-system                |
| Packages      | `@acviss/react`, `@acviss/tokens`, `@acviss/icons`, `@acviss/web` |
| Licence       | Source-available, not open source. See [LICENSE](LICENSE).        |

## Principles

When two options both look fine, these six ideas help pick one. Each comes with a question to ask.

| Principle            | In short                                                                       | Ask yourself                                                                    |
| -------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Calm first           | Neutral surfaces, thin lines and one strong colour, so content stands out.     | Is there one thing on this screen that should stand out, and does it?           |
| One source of truth  | Every colour, size and space is a token. Figma and code read the same values.  | Is every colour, size and space a token, and not a number I typed?              |
| Simple before clever | A component does one job with few options.                                     | Can I take an option away and still get the job done?                           |
| Clear states         | Hover, focus, disabled and error always look different from the normal state.  | Could someone tell the state without reading the label?                         |
| Usable by everyone   | Keyboard, screen readers and low vision are part of the design from the start. | Can I do this with the keyboard alone, and does a screen reader say what it is? |
| Built to be changed  | Teams can add their own colours and keep the same structure.                   | If a team changes the colours, does this still work?                            |

When two principles disagree, keep what people need to act on, and quiet everything else.

## Rules for building with Acviss

These apply to people and to AI tools alike.

- Import components from `@acviss/react`. Do not rebuild a component that exists.
- Use the `--ac-*` CSS variables for colour, spacing, radius, type and shadow. Do not hard-code hex values or pixel sizes.
- Use colour roles (for example `--ac-color-primary`, `--ac-color-on-surface`), not raw ramp shades such as `--ac-color-primary-500`.
- There is no secondary or tertiary colour in the system.
- Icons come from `@acviss/icons`.
- Use sentence case for titles, buttons and labels, and start a button label with a verb that says what happens.
- Never use colour alone to say something. Add a word or an icon.
- Every interactive element must be reachable and usable with the keyboard, with a visible focus ring.

Install and set up:

```bash
npm install @acviss/react @acviss/tokens
```

```js
import '@acviss/react/styles.css';
```

## Colour

Colour has two layers. **Ramps** are the raw shades. **Roles** give a shade a job. Components read roles, never raw shades, so changing a role re-colours everything that uses it. Each fill role has an `on-` role for the text and icons that sit on it. Always use the two together.

Ramps: `primary`, `success`, `warning`, `error`, `info`, `neutral`. Shades run 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 (`neutral` also has 150). There are also `black` and `white` alpha ramps (for example `--ac-color-black-a10`). Ramp tokens follow the pattern `--ac-color-<ramp>-<shade>`.

The brand colour is `primary`. There is no secondary or tertiary colour. Status colours are `success`, `warning`, `error` and `info`, each with a solid role, a container role and an `on-` role for each.

| Role token                             | Value                  | Use                                                    |
| -------------------------------------- | ---------------------- | ------------------------------------------------------ |
| `--ac-color-primary`                   | `#007afe`              | Main buttons, links, selected items and focus          |
| `--ac-color-on-primary`                | `#ffffff`              | Text and icons on a primary fill                       |
| `--ac-color-primary-container`         | `#e6f2ff`              | Soft fills such as chips, tonal buttons and highlights |
| `--ac-color-on-primary-container`      | `#0058b7`              | Text and icons on a primary container                  |
| `--ac-color-success`                   | `#65b54e`              | Confirmed steps, success messages and positive badges  |
| `--ac-color-on-success`                | `#121212`              | Text and icons on a success fill                       |
| `--ac-color-success-container`         | `#f0f8ed`              | Soft fill for success messages                         |
| `--ac-color-on-success-container`      | `#498238`              | Text and icons on a success container                  |
| `--ac-color-warning`                   | `#ff9900`              | Cautions and things that need a second look            |
| `--ac-color-on-warning`                | `#121212`              | Text and icons on a warning fill                       |
| `--ac-color-warning-container`         | `#fff5e6`              | Soft fill for warning messages                         |
| `--ac-color-on-warning-container`      | `#8c5400`              | Text and icons on a warning container                  |
| `--ac-color-error`                     | `#f84742`              | Failed fields, error messages and delete actions       |
| `--ac-color-on-error`                  | `#ffffff`              | Text and icons on a error fill                         |
| `--ac-color-error-container`           | `#feedec`              | Soft fill for error messages                           |
| `--ac-color-on-error-container`        | `#b33330`              | Text and icons on a error container                    |
| `--ac-color-info`                      | `#2563eb`              | Helpful notes, tips and neutral information            |
| `--ac-color-on-info`                   | `#ffffff`              | Text and icons on a info fill                          |
| `--ac-color-info-container`            | `#e9effd`              | Soft fill for info messages                            |
| `--ac-color-on-info-container`         | `#1a46a7`              | Text and icons on a info container                     |
| `--ac-color-background`                | `#f9fafc`              | The page behind everything                             |
| `--ac-color-surface`                   | `#f5f5f5`              | Large, quiet areas such as sidebars                    |
| `--ac-color-surface-bright`            | `#fafafa`              | Areas that should feel slightly lifted                 |
| `--ac-color-surface-container-lowest`  | `#ffffff`              | Cards, fields and popovers                             |
| `--ac-color-surface-container-low`     | `#fafafa`              | Sections inside a page                                 |
| `--ac-color-surface-container`         | `#f5f5f5`              | Default container fill                                 |
| `--ac-color-surface-container-high`    | `#eeeeee`              | Hovered or raised containers                           |
| `--ac-color-surface-container-highest` | `#e0e0e0`              | The strongest container fill                           |
| `--ac-color-on-surface`                | `#121212`              | Headings and body text                                 |
| `--ac-color-on-surface-variant`        | `#6b6b6b`              | Helper text, captions and icons                        |
| `--ac-color-white`                     | `#ffffff`              | Fixed white. It does not change with roles             |
| `--ac-color-outline-1`                 | `rgb(18 18 18 / 0.1)`  | The softest divider                                    |
| `--ac-color-outline-2`                 | `rgb(18 18 18 / 0.12)` | A line between outline-1 and outline-3                 |
| `--ac-color-outline-3`                 | `rgb(18 18 18 / 0.16)` | Field borders and dividers                             |
| `--ac-color-outline-4`                 | `rgb(18 18 18 / 0.2)`  | A line between outline-3 and outline-5                 |
| `--ac-color-outline-5`                 | `rgb(18 18 18 / 0.24)` | The strongest line                                     |
| `--ac-color-outline-strong`            | `#8c8c8c`              | Border for inputs and controls                         |
| `--ac-color-scrim`                     | `rgb(18 18 18 / 0.7)`  | The dimmed layer behind dialogs                        |
| `--ac-color-control-track`             | `#e0e0e0`              | The track behind a toggle or a tab list                |
| `--ac-color-control-border`            | `#bdbdbd`              | Borders of checkboxes, radios and switches             |
| `--ac-color-control-border-strong`     | `#9e9e9e`              | A stronger border for controls                         |
| `--ac-color-focus-ring`                | `rgb(0 122 254 / 0.2)` | The halo around a focused control                      |

## Typography

The typeface is `Nunito Sans` (`--ac-font-family`). Weights: regular 400, medium 500, semibold 600, bold 700. Use the type tokens, not raw sizes.

| Style         | Size | Line height | Weight | Emphasised weight |
| ------------- | ---- | ----------- | ------ | ----------------- |
| `display-lg`  | 56px | 76px        | 400    | 500               |
| `display-md`  | 48px | 64px        | 400    | 500               |
| `display-sm`  | 40px | 54px        | 400    | 500               |
| `heading-lg`  | 32px | 44px        | 400    | 500               |
| `heading-md`  | 28px | 38px        | 400    | 500               |
| `heading-sm`  | 24px | 32px        | 400    | 500               |
| `title-lg`    | 20px | 26px        | 500    | 600               |
| `title-md`    | 16px | 22px        | 500    | 600               |
| `title-sm`    | 14px | 20px        | 500    | 600               |
| `label-lg`    | 14px | 20px        | 500    | 600               |
| `label-md`    | 12px | 16px        | 500    | 600               |
| `label-sm`    | 10px | 14px        | 500    | 600               |
| `body-lg`     | 16px | 24px        | 400    | 500               |
| `body-md`     | 14px | 20px        | 400    | 500               |
| `body-sm`     | 12px | 18px        | 400    | 500               |
| `caption-md`  | 12px | 16px        | 400    | 500               |
| `overline-md` | 10px | 15px        | 400    | 500               |

Each style is a set of four tokens: `--ac-text-<group>-<size>-size`, `-line-height`, `-weight` and `-weight-emphasized`.

## Spacing

Space comes from one scale. Use `--ac-space-<n>` for padding, margins and gaps.

| Token            | Value |
| ---------------- | ----- |
| `--ac-space-0`   | 0px   |
| `--ac-space-2`   | 2px   |
| `--ac-space-4`   | 4px   |
| `--ac-space-6`   | 6px   |
| `--ac-space-8`   | 8px   |
| `--ac-space-10`  | 10px  |
| `--ac-space-12`  | 12px  |
| `--ac-space-14`  | 14px  |
| `--ac-space-16`  | 16px  |
| `--ac-space-18`  | 18px  |
| `--ac-space-20`  | 20px  |
| `--ac-space-24`  | 24px  |
| `--ac-space-28`  | 28px  |
| `--ac-space-32`  | 32px  |
| `--ac-space-40`  | 40px  |
| `--ac-space-48`  | 48px  |
| `--ac-space-56`  | 56px  |
| `--ac-space-64`  | 64px  |
| `--ac-space-80`  | 80px  |
| `--ac-space-96`  | 96px  |
| `--ac-space-128` | 128px |
| `--ac-space-192` | 192px |
| `--ac-space-256` | 256px |

## Radius

| Token              | Value  |
| ------------------ | ------ |
| `--ac-radius-none` | 0px    |
| `--ac-radius-2xs`  | 2px    |
| `--ac-radius-xs`   | 4px    |
| `--ac-radius-sm`   | 8px    |
| `--ac-radius-md`   | 12px   |
| `--ac-radius-lg`   | 16px   |
| `--ac-radius-xl`   | 20px   |
| `--ac-radius-2xl`  | 24px   |
| `--ac-radius-3xl`  | 28px   |
| `--ac-radius-4xl`  | 32px   |
| `--ac-radius-5xl`  | 48px   |
| `--ac-radius-full` | 1000px |

## Border width

| Token                          | Value |
| ------------------------------ | ----- |
| `--ac-border-width-none`       | 0px   |
| `--ac-border-width-default`    | 1px   |
| `--ac-border-width-strong`     | 2px   |
| `--ac-border-width-focus-ring` | 4px   |

## Sizes

Controls come in three heights. Icons come in five sizes.

| Token                  | Value |
| ---------------------- | ----- |
| `--ac-size-control-sm` | 32px  |
| `--ac-size-control-md` | 40px  |
| `--ac-size-control-lg` | 48px  |
| `--ac-size-icon-xs`    | 12px  |
| `--ac-size-icon-sm`    | 16px  |
| `--ac-size-icon-md`    | 20px  |
| `--ac-size-icon-lg`    | 24px  |
| `--ac-size-icon-xl`    | 32px  |

## Elevation

Shadows show layers. Use the down shadows for raised surfaces. Matching `--ac-shadow-up-*` tokens exist for surfaces that cast upward.

| Token                  | Value                                                                            |
| ---------------------- | -------------------------------------------------------------------------------- |
| `--ac-shadow-down-xs`  | `0px 1px 2px 0px rgb(18 18 18 / 0.04)`                                           |
| `--ac-shadow-down-sm`  | `0px 1px 2px 0px rgb(18 18 18 / 0.08), 0px 1px 3px 0px rgb(18 18 18 / 0.1)`      |
| `--ac-shadow-down-md`  | `0px 2px 4px -2px rgb(18 18 18 / 0.08), 0px 4px 8px -2px rgb(18 18 18 / 0.1)`    |
| `--ac-shadow-down-lg`  | `0px 4px 6px -2px rgb(18 18 18 / 0.04), 0px 12px 16px -4px rgb(18 18 18 / 0.08)` |
| `--ac-shadow-down-xl`  | `0px 8px 8px -4px rgb(18 18 18 / 0.04), 0px 20px 24px -4px rgb(18 18 18 / 0.08)` |
| `--ac-shadow-down-2xl` | `0px 24px 48px -12px rgb(18 18 18 / 0.2)`                                        |
| `--ac-shadow-down-3xl` | `0px 32px 64px -12px rgb(18 18 18 / 0.16)`                                       |

## Layout grid

- Desktop: 16 columns, 16px gutter, 16px margin
- Tablet: 12 columns, 24px gutter, 56px columns
- Mobile: 4 columns, 16px gutter, 16px margin

## States

Every interactive component uses the same states, so the same kind of control behaves the same way everywhere.

| State    | What changes                                                                          |
| -------- | ------------------------------------------------------------------------------------- |
| Enabled  | The resting look.                                                                     |
| Hover    | Buttons and chips get a soft shadow (`--ac-shadow-down-md`). It never changes size.   |
| Focus    | A halo from `--ac-color-focus-ring` appears around the control.                       |
| Pressed  | The hover shadow goes, so the control looks pushed in.                                |
| Disabled | The control fades to 60 percent opacity and ignores input.                            |
| Error    | A red border and tint, and a message below that says how to fix the problem, in text. |

```css
.control:hover:not(:disabled) {
  box-shadow: var(--ac-shadow-down-md);
}
.control:active:not(:disabled) {
  box-shadow: none;
}
.control:focus-visible {
  box-shadow: 0 0 0 4px var(--ac-color-focus-ring);
}
.control:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

## Accessibility

Acviss aims to meet WCAG 2.2 level AA. That is a goal the system is designed and tested towards, not a certificate, and the system has not had an outside audit. Components still need to be checked in your own product, because content and layout change the result.

- Text needs a contrast ratio of at least 4.5 : 1 (3 : 1 for large text). The edge of a control, or an icon that carries meaning, needs at least 3 : 1.
- Use the real control. A button, link or field from the system already works with a keyboard and a screen reader.
- Fields have visible labels. Icon-only buttons have a name for screen readers.
- Text can grow and layouts can reflow. Check screens at 200 percent zoom.
- Motion is small and respects `prefers-reduced-motion`.

Contrast of the main pairs, calculated from the token values when this file is built:

| Use                  | Text                   | Background                 | Ratio     | AA    |
| -------------------- | ---------------------- | -------------------------- | --------- | ----- |
| Body text            | `on-surface`           | `surface-container-lowest` | 18.73 : 1 | Pass  |
| Supporting text      | `on-surface-variant`   | `surface-container-lowest` | 5.33 : 1  | Pass  |
| Primary button label | `on-primary`           | `primary`                  | 4.03 : 1  | Check |
| Primary text on tint | `on-primary-container` | `primary-container`        | 6.01 : 1  | Pass  |
| Error button label   | `on-error`             | `error`                    | 3.52 : 1  | Check |
| Error text on tint   | `on-error-container`   | `error-container`          | 5.40 : 1  | Pass  |
| Field border         | `outline-strong`       | `surface-container-lowest` | 3.36 : 1  | Pass  |

## Content and writing

Write the way a helpful colleague would talk: plain, calm and direct.

- Say what happens. A label that names the result, such as "Delete project", beats "OK".
- Use the person's words, not the system's.
- Be brief. One idea to a sentence.
- Do not blame. Say what went wrong and how to fix it.
- Error messages say what went wrong, then how to fix it, next to the field.
- Empty states explain why they are empty and offer one next step.
- Use the same word for the same thing everywhere.
- Write dates as DD/MM/YYYY. Use numerals for numbers: "3 files", not "three files".
- Link text makes sense on its own. Write "See the grid values", not "Click here".

## Components

56 exports from `@acviss/react`. Import them by name, for example `import { Button } from '@acviss/react'`. The full props, types and defaults of every component are in [components.json](https://roghith002.github.io/acviss-design-system/components.json).

| Component          | Summary                                                                                               | Docs                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `AdvancedSearch`   | A search bar with a category.                                                                         | [docs](https://roghith002.github.io/acviss-design-system/docs/components/advanced-search/)   |
| `Alert`            | Shows a message that needs attention.                                                                 | [docs](https://roghith002.github.io/acviss-design-system/docs/components/alert/)             |
| `Avatar`           | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/avatar/)            |
| `AvatarGroup`      | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/avatar/)            |
| `Badge`            | Labels the status of something.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/badge/)             |
| `Breadcrumbs`      | Shows where a page sits in the site.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/breadcrumbs/)       |
| `Button`           | Starts an action. Four variants, three sizes, icons before or after the label, and an optional count. | [docs](https://roghith002.github.io/acviss-design-system/docs/components/button/)            |
| `ButtonDropdown`   | A button that opens a menu of actions.                                                                | [docs](https://roghith002.github.io/acviss-design-system/docs/components/button-dropdown/)   |
| `CarouselBanner`   | Shows one banner at a time.                                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/carousel-banner/)   |
| `Checkbox`         | Lets people pick any number of options.                                                               | [docs](https://roghith002.github.io/acviss-design-system/docs/components/checkbox/)          |
| `CheckboxDropdown` | A compact menu where people tick several options.                                                     | [docs](https://roghith002.github.io/acviss-design-system/docs/components/checkbox-dropdown/) |
| `CheckboxGroup`    | Lets people pick any number of options.                                                               | [docs](https://roghith002.github.io/acviss-design-system/docs/components/checkbox/)          |
| `Chip`             | A small label that can be picked or removed.                                                          | [docs](https://roghith002.github.io/acviss-design-system/docs/components/chip/)              |
| `ChipDropdown`     | A small label that can be picked or removed.                                                          | [docs](https://roghith002.github.io/acviss-design-system/docs/components/chip/)              |
| `ChipInput`        | Turns typed words into removable chips.                                                               | [docs](https://roghith002.github.io/acviss-design-system/docs/components/chip-input/)        |
| `ColumnVisibility` | Lets people choose which table columns show.                                                          | [docs](https://roghith002.github.io/acviss-design-system/docs/components/column-visibility/) |
| `CountrySelect`    | Picks a country from a list with flags.                                                               | [docs](https://roghith002.github.io/acviss-design-system/docs/components/country-select/)    |
| `DatePicker`       | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/acviss-design-system/docs/components/date-picker/)       |
| `DatePickerField`  | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/acviss-design-system/docs/components/date-picker/)       |
| `DateRangePicker`  | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/acviss-design-system/docs/components/date-picker/)       |
| `Drawer`           | A panel that slides in from the right.                                                                | [docs](https://roghith002.github.io/acviss-design-system/docs/components/drawer/)            |
| `FileUpload`       | Adds files by choosing or dropping them.                                                              | [docs](https://roghith002.github.io/acviss-design-system/docs/components/file-upload/)       |
| `Flag`             | Picks a country from a list with flags.                                                               | [docs](https://roghith002.github.io/acviss-design-system/docs/components/country-select/)    |
| `IconButton`       | Starts an action. Four variants, three sizes, icons before or after the label, and an optional count. | [docs](https://roghith002.github.io/acviss-design-system/docs/components/button/)            |
| `IndicatorBadge`   | Labels the status of something.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/badge/)             |
| `InfoTooltip`      | A short hint on hover or focus.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tooltip/)           |
| `LabelledAvatar`   | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/avatar/)            |
| `MultiSelect`      | Picks several options from a list.                                                                    | [docs](https://roghith002.github.io/acviss-design-system/docs/components/multi-select/)      |
| `NumberStepper`    | Raises or lowers a number.                                                                            | [docs](https://roghith002.github.io/acviss-design-system/docs/components/number-stepper/)    |
| `Overlay`          |                                                                                                       | [docs](undefined)                                                                            |
| `Pagination`       | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/table/)             |
| `PhoneInput`       | A phone field with a country calling code.                                                            | [docs](https://roghith002.github.io/acviss-design-system/docs/components/phone-input/)       |
| `Radio`            | Lets people pick exactly one option.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/radio/)             |
| `RadioGroup`       | Lets people pick exactly one option.                                                                  | [docs](https://roghith002.github.io/acviss-design-system/docs/components/radio/)             |
| `SearchField`      | Searches a list or a page.                                                                            | [docs](https://roghith002.github.io/acviss-design-system/docs/components/search-field/)      |
| `Select`           | Picks one option from a list.                                                                         | [docs](https://roghith002.github.io/acviss-design-system/docs/components/select/)            |
| `Sidebar`          | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/main-navigation/)   |
| `SidebarItem`      | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/main-navigation/)   |
| `SidebarMenuItem`  | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/main-navigation/)   |
| `SidebarSubItem`   | A small menu for the sections inside one main item.                                                   | [docs](https://roghith002.github.io/acviss-design-system/docs/components/sub-navigation/)    |
| `SidebarSubMenu`   | A small menu for the sections inside one main item.                                                   | [docs](https://roghith002.github.io/acviss-design-system/docs/components/sub-navigation/)    |
| `SidebarToggle`    | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/main-navigation/)   |
| `Tab`              | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tabs/)              |
| `Table`            | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/table/)             |
| `TableImage`       |                                                                                                       | [docs](undefined)                                                                            |
| `TableToolbar`     | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/table/)             |
| `TabList`          | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tabs/)              |
| `TabPanel`         | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tabs/)              |
| `Tabs`             | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tabs/)              |
| `TextArea`         | Lets people type a longer answer.                                                                     | [docs](https://roghith002.github.io/acviss-design-system/docs/components/text-area/)         |
| `TextField`        | Lets people type a short answer.                                                                      | [docs](https://roghith002.github.io/acviss-design-system/docs/components/text-field/)        |
| `Toast`            | A short message that hides by itself.                                                                 | [docs](https://roghith002.github.io/acviss-design-system/docs/components/toast/)             |
| `ToastProvider`    | A short message that hides by itself.                                                                 | [docs](https://roghith002.github.io/acviss-design-system/docs/components/toast/)             |
| `Toggle`           | Switches one setting on or off.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/toggle/)            |
| `Tooltip`          | A short hint on hover or focus.                                                                       | [docs](https://roghith002.github.io/acviss-design-system/docs/components/tooltip/)           |
| `VisuallyHidden`   |                                                                                                       | [docs](undefined)                                                                            |

## Design and code stay in sync

`packages/tokens/src/tokens.json` is the source of truth for the code, and it mirrors the Figma file. The tokens package builds the CSS variables, JSON and TypeScript from it. To change a value, change the token, then rebuild.

## More for AI tools

- [llms.txt](https://roghith002.github.io/acviss-design-system/llms.txt): a short index of the docs
- [llms-full.txt](https://roghith002.github.io/acviss-design-system/llms-full.txt): all documentation in one file
- [components.json](https://roghith002.github.io/acviss-design-system/components.json): every component with its props, types, defaults and tokens
