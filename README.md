<div align="center">

# Nemo UI

[![npm version](https://img.shields.io/npm/v/@nemo-ui/ui?style=flat-square)](https://www.npmjs.com/package/@nemo-ui/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**A modern, production-ready React component library with CSS Variables theming, dark mode, and full TypeScript support.**

[Getting Started](#getting-started) • [Theming](#theming) • [Components](#components) • [Storybook](#storybook) • [Scripts](#available-scripts)

</div>

---

## Features

- **Type-Safe** — Full TypeScript support with strict types
- **CSS Variables Theming** — Runtime token override via `ThemeProvider` / `useTheme`, static fallback in CSS
- **Dark Mode** — Built-in dark palette, automatic `prefers-color-scheme` detection, manual toggle via `ThemeProvider` or Storybook toolbar
- **Modular** — Import only what you need; tree-shaking friendly
- **SCSS Modules + Inline Styles** — Dual-track styling: Button/Input use SCSS with `var(--nemo-*)` + fallbacks, Typography uses `useTheme()` inline
- **Storybook v8** — Interactive component explorer with dark mode toolbar
- **Accessible** — WCAG 2.1 AA patterns (a11y addon)

---

## Getting Started

### Prerequisites

- **Node.js**: >= 22 (versions used by CI)
- **pnpm**: >= 11

### Install & Run

```bash
git clone https://github.com/garfieldvans/nemo-ui.git
cd nemo-ui
pnpm install
pnpm dev          # start playground
pnpm storybook    # open Storybook on port 6006
```

### Basic Usage

```tsx
// Wajib — CSS tidak di-attach otomatis oleh entry JS;
// tanpa baris ini komponen tampil tanpa styling.
import "@nemo-ui/ui/index.css";
import { ThemeProvider, Button, Input, Typography } from "@nemo-ui/ui";

function App() {
  return (
    <ThemeProvider mode="dark">
      <Typography variant="h1" color="primary">
        Hello Nemo UI
      </Typography>
      <Input label="Email" placeholder="you@example.com" />
      <Button>Submit</Button>
    </ThemeProvider>
  );
}
```

---

## Theming

Nemo UI uses **CSS Custom Properties** for theming. Tokens are defined in TypeScript (`src/theme/tokens.ts`) and emitted as static CSS in `src/styles/themes.scss`.

### ThemeProvider / useTheme

```tsx
import { ThemeProvider, useTheme } from "@nemo-ui/ui";

// Wrap your app (sets data-theme + inline CSS vars on wrapper)
<ThemeProvider mode="dark" theme={{ colors: { primary: { 500: "#FF5722" } } }}>
  <YourApp />
</ThemeProvider>;

// Inside any component — read the current theme
function StatusBadge() {
  const { theme, mode } = useTheme();
  return <span style={{ color: theme.colors.success }}>{mode} mode</span>;
}
```

### CSS Variable Pattern

All component SCSS uses `var(--nemo-*)` with hex fallbacks:

```scss
background: var(--nemo-primary-500, #4285f4);
color: var(--nemo-neutral-900, #202124);
// color-mix for opacity (rgba doesn't work with var())
box-shadow: 0 0 0 3px color-mix(in srgb, var(--nemo-primary-500) 20%, transparent);
```

### Dark Mode

Dark vars are applied three ways (safely layered):

| Layer                 | Mechanism                                                                  |
| --------------------- | -------------------------------------------------------------------------- |
| **Static CSS**        | `:root[data-theme="dark"]` block in `themes.scss`                          |
| **System preference** | `@media (prefers-color-scheme: dark)` on `:root:not([data-theme="light"])` |
| **Runtime**           | `ThemeProvider` renders wrapper with `data-theme` attr + inline `style`    |

---

## Components

| Component                  | Styling                    | Description                                                                                                  |
| -------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Button**                 | SCSS Module                | `filled` / `outlined` / `text` variants, 3 sizes, color props                                                |
| **IconButton**             | SCSS Module                | Square icon-only button built on Button; required `label` becomes the accessible name + native `title`       |
| **Input**                  | SCSS Module                | `outlined` / `filled` / `ghost` variants, floating label, icons, prefix/suffix, clearable                    |
| **Textarea**               | SCSS Module                | Extends Input patterns, character count, rows                                                                |
| **Typography**             | Inline + `useTheme()`      | 12 variants (h1–h6, body, caption, overline, button), semantic `as` prop                                     |
| **Card**                   | SCSS Module                | Header, body, footer; `filled` / `outlined` variants                                                         |
| **Badge**                  | SCSS Module                | `filled` / `outlined` / `dot` variants, color and size props                                                 |
| **Avatar**                 | SCSS Module                | Image, initials fallback, sizes, shape; `AvatarGroup` for stacked avatars                                    |
| **Divider**                | SCSS Module                | Horizontal / vertical orientation                                                                            |
| **Stack**                  | SCSS Module                | Vertical or horizontal layout with configurable spacing and wrap                                             |
| **Select**                 | SCSS Module                | `outlined` / `filled` / `ghost`, searchable, clearable, sizes                                                |
| **Combobox**               | SCSS Module                | Multi-select searchable dropdown, client-side filter or async via `onQueryChange`, loading and empty states  |
| **DatePicker**             | SCSS Module                | Single and range calendar picker; `min`/`max`, clearable, `dd/mm/yyyy` and `yyyy-mm-dd` formats              |
| **FileUpload**             | SCSS Module                | Drag-and-drop and click upload; `accept`/`maxSize`/`maxFiles` validation, per-file status, `onReject`        |
| **Checkbox**               | SCSS Module                | Checked / unchecked, indeterminate, colors, error state                                                      |
| **Radio** / **RadioGroup** | SCSS Module                | Grouped selection, vertical / horizontal orientation                                                         |
| **Switch**                 | SCSS Module                | On/off toggle, sizes, color, label and helper text                                                           |
| **FormField**              | SCSS Module                | Label + optional helper text / error, vertical or horizontal layout                                          |
| **Skeleton**               | SCSS Module                | Text lines, circle, rect; animation variants                                                                 |
| **Spinner**                | Inline + `useTheme()`      | Sizes and color variants                                                                                     |
| **Progress**               | SCSS Module                | Line and circle variants, indeterminate, value / color options                                               |
| **Alert**                  | SCSS Module                | `surface` / `filled` variants, tone colors, closable, action slot                                            |
| **Toast**                  | SCSS Module + `useToast()` | Success / error / warning / info, custom duration, dismiss                                                   |
| **Modal**                  | SCSS Module                | Centered dialog, header, footer, controlled open state                                                       |
| **Drawer**                 | SCSS Module                | Edge panel, placement and size variants, focus trap and scroll lock                                          |
| **Tooltip**                | SCSS Module                | Hover / focus trigger, placement, open/close delays                                                          |
| **Popover**                | SCSS Module                | Trigger + floating panel, placement, offset, auto-flip                                                       |
| **Menu**                   | SCSS Module                | Trigger + items, divider, item states and selection pattern                                                  |
| **Tabs**                   | SCSS Module                | ARIA tablist, line/pill variants, arrow-key navigation that skips disabled, controlled/uncontrolled          |
| **Table**                  | SCSS Module                | Generic `columns`/`data`, custom cell render, align, striped, empty state                                    |
| **Pagination**             | SCSS Module                | Page window with ellipsis, first/prev/next/last, controlled `page` / uncontrolled `defaultPage`              |
| **ScrollToTop**            | SCSS Module                | Floating button after a scroll threshold, three placements and sizes, optional label, reduced-motion aware   |
| **Breadcrumb**             | SCSS Module                | `nav` + ordered list, `aria-current="page"` on the last item, link/button items, custom separator            |
| **Accordion**              | SCSS Module                | Disclosure panels, single or `multiple`, `aria-expanded`/`region` wiring, `bordered`/`plain` variants        |
| **Stepper**                | SCSS Module                | Horizontal/vertical steps; derived complete/current/upcoming (+ `error` override), clickable completed steps |
| **EmptyState**             | SCSS Module                | Centered/left placeholder for empty lists and search results; icon, description, and action slots            |
| **Chip**                   | SCSS Module                | Label pill reusing Badge colors; optional click and removable (×) with accessible `removeLabel`              |

---

## API Conventions

Canonical API patterns — keep these when adding new components.

### Controlled / uncontrolled

| Family            | Pattern                                                                                                                   | Components                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Native form       | `value` / `checked` + `onChange(event)` + `defaultValue` / `defaultChecked` (React native)                                | Input, Textarea, Checkbox, Radio, Switch |
| Composite value   | `value` + `defaultValue` + `onChange(value)` — receives the value, not the event (Pagination uses `page` + `defaultPage`) | Select, RadioGroup, Tabs, Pagination     |
| Modal overlay     | controlled-only: `open` + `onOpenChange`                                                                                  | Modal, Drawer                            |
| Non-modal overlay | both: `open` + `onOpenChange` + `defaultOpen`                                                                             | Popover, Menu                            |

### Form status

- Text-entry fields (Input, Textarea, Select): full status set — `status`, `error`, `warning`, `success`, `helperText`. Render precedence: error > warning > success > status.
- Binary controls (Checkbox, Radio, Switch): `error` + `helperText` only — sufficient for on/off choices.
- The helper/error message is rendered by the field itself (`role="alert"`, `aria-describedby`, `aria-invalid`, plus `aria-errormessage` on error). `FormField` is only the label/layout layer — do not pass `error` to both layers at once or the message renders twice.

### Slots vs sub-components vs provider

- Slot props for dialogs: `title`, `description`, `footer` (Modal, Drawer).
- Namespaced sub-components when they share a contract with their parent: `Menu.Item`, `Menu.Divider`.
- Flat exports for presentational sections: `CardHeader`, `CardBody`, `CardFooter`.
- Provider + hook for imperative/transient APIs: `ToastProvider` + `useToast()`.

Overlay behavior rules (Portal, modal vs non-modal, Escape, focus, scroll lock) live in [`packages/ui/src/styles/overlay-contract.md`](packages/ui/src/styles/overlay-contract.md).

---

## Storybook

Interactive component explorer with **dark/light mode toggle** in the toolbar.

```bash
pnpm storybook        # dev server at http://localhost:6006
pnpm build-storybook  # static build → storybook-static/
```

Stories are located at `packages/ui/src/components/**/*.stories.tsx`.

Build Storybook otomatis ter-deploy ke GitHub Pages setiap push ke `main`
(`.github/workflows/storybook-deploy.yml`), dan setiap PR di-snapshot oleh
[Chromatic](https://www.chromatic.com/) (`visual-regression.yml`). Review visual aktif setelah secret
`CHROMATIC_PROJECT_TOKEN` diisi di repository settings; tanpa secret, job-nya hijau tanpa
menjalankan apa pun.

## Accessibility Checks

`src/a11y.test.tsx` merender setiap komponen dan menjalankan [axe](https://github.com/dequelabs/axe-core)
lewat `vitest-axe`, sehingga regresi ARIA seperti label yang hilang atau atribut yang tidak sah
langsung menggagalkan `pnpm test:run`. Aturan `color-contrast` dimatikan karena jsdom tidak punya
canvas; kontras tetap diperiksa manual lewat Storybook a11y addon.

---

## Release

Paket `@nemo-ui/ui` dirilis dengan [changesets](https://github.com/changesets/changesets) lewat
`.github/workflows/release.yml`.

1. Sertakan changeset (`pnpm changeset`) di PR yang mengubah `packages/ui`.
2. Setelah PR di-merge ke `main`, workflow membuka PR **“chore(release): version packages”** berisi
   versi baru + `CHANGELOG.md`.
3. Merge PR tersebut → workflow membangun `dist`, menjalankan seluruh test, lalu publish ke npm dengan
   [provenance](https://docs.npmjs.com/generating-provenance-statements), git tag `@nemo-ui/ui@x.y.z`,
   dan GitHub Release.

Sekali setup: secret `NPM_TOKEN` (granular/automation token dengan izin publish ke scope `@nemo`),
scope `@nemo` yang sudah dimiliki, dan repo publik — provenance butuh OIDC dan tidak jalan di repo
private. Playground tidak ikut dirilis.

Publish manual tetap mungkin untuk keadaan darurat (`pnpm release`); `prepublishOnly` di
`packages/ui` membangun ulang `dist` dan menjalankan test lebih dulu, tanpa provenance.

---

## Available Scripts

| Script                  | Description                                         |
| ----------------------- | --------------------------------------------------- |
| `pnpm dev`              | Start playground dev server                         |
| `pnpm build`            | Build UI library + playground                       |
| `pnpm build:ui`         | Build UI library only                               |
| `pnpm build:playground` | Build playground only                               |
| `pnpm test`             | Run vitest in watch mode                            |
| `pnpm test:run`         | Run vitest once                                     |
| `pnpm lint`             | ESLint on `packages/ui/src` + `apps/playground/src` |
| `pnpm typecheck`        | TypeScript type-check all packages                  |
| `pnpm storybook`        | Start Storybook dev server (port 6006)              |
| `pnpm build-storybook`  | Static Storybook build                              |
| `pnpm tokens:build`     | Regenerate `themes.scss` from `tokens.ts`           |
| `pnpm tokens:check`     | Verify `themes.scss` is in sync (used in CI)        |
| `pnpm clean`            | Remove all build artifacts                          |
| `pnpm format`           | Format the whole repo with Prettier                 |
| `pnpm format:check`     | Verify formatting without writing (used in CI)      |
| `pnpm changeset`        | Record a change for the next release                |
| `pnpm version-packages` | Apply changesets (versions + CHANGELOG)             |
| `pnpm release`          | Publish `@nemo-ui/ui` to npm                        |

---

## Project Structure

```
nemo-ui/
├── apps/
│   └── playground/               # Vite + React demo app
├── packages/
│   └── ui/                       # @nemo-ui/ui library
│       └── src/
│           ├── components/       # All components (+ stories)
│           ├── foundations/      # Static token objects (colors, spacing, etc.)
│           ├── theme/            # ThemeTokens, ThemeProvider, useTheme
│           ├── styles/           # SCSS: _variables, themes.scss, mixins, reset
│           └── utils/            # isNil, isFunction, composeRefs, mergeProps
├── .storybook/                   # Storybook v8 config (main.ts, preview.ts)
├── eslint.config.js              # Root ESLint flat config
└── LICENSE                       # MIT
```

---

## Design Tokens

Tokens live in two places:

| Location                             | Purpose                                                                                |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| `packages/ui/src/theme/tokens.ts`    | **Source of truth** — `ThemeTokens` type, `defaultTheme`, `darkTheme`, `toCssVarMap()` |
| `packages/ui/src/styles/themes.scss` | **Generated** by `pnpm tokens:build`; jangan diedit manual, CI memeriksa drift-nya     |

### Available Tokens

- `colors.primary[50–900]`, `colors.neutral[0–900]`
- `colors.success`, `colors.warning`, `colors.error`, `colors.info`
- `colors.surface.{success,warning,error}` — tinted backgrounds for status states
- `spacing[0–24]`, `radius.{none,sm,md,lg,xl,full}`
- `shadow.{sm,md,lg,xl}`, `opacity.{disabled,hover,pressed}`

---

## Project Roadmap

### Sprint 1 (Completed)

- [x] Project setup (pnpm monorepo, Vite, TypeScript)
- [x] Foundation tokens (colors, spacing, radius, shadows, typography)
- [x] Button, Input, Textarea, Typography components
- [x] CSS Variables theming system + dark mode
- [x] ThemeProvider / useTheme runtime API
- [x] Storybook v8 + dark mode toolbar
- [x] ESLint flat config + Vitest
- [x] Utility functions (isNil, isFunction, composeRefs, mergeProps)

### Current Components

Komponen berikut sudah ada di `@nemo-ui/ui` dan digunakan melalui playground / Storybook:

- Button, IconButton, Input, Textarea, Typography
- Card, Badge, Chip, Avatar, AvatarGroup, Divider, Stack
- Select, Combobox, DatePicker, FileUpload
- Checkbox, Radio, RadioGroup, Switch, FormField
- Skeleton, Spinner, Progress, Alert, Toast
- Modal, Drawer, Tooltip, Popover, Menu
- Tabs, Table, Pagination, ScrollToTop
- Breadcrumb, Accordion, Stepper, EmptyState

### Near-term

- [ ] Stabilisasi dan konsistensi perilaku overlay (Modal / Drawer / Popover / Menu / Tooltip)
- [ ] Penajaman dokumentasi komponen (props, contoh, aksesibilitas)
- [x] Sinkronisasi token tema: `themes.scss` di-generate dari `tokens.ts` (`pnpm tokens:build` + `tokens:check` di CI)

### Later

- [ ] Visual regression checks dengan Chromatic aktif (secret `CHROMATIC_PROJECT_TOKEN`)

---

## License

MIT — see [LICENSE](LICENSE)

---

<div align="center">

Made with ❤️ by the Nemo UI team

</div>
