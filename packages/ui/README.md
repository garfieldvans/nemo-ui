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

### Requirements

- **React 19** — `react` dan `react-dom` `^19` adalah peer dependency, tidak ikut di-bundle.
- **Node.js >= 22** hanya dibutuhkan untuk tooling lokal (versi yang dipakai CI).
- Paket ini ESM murni, jadi butuh bundler yang mendukung ESM (Vite, Next.js, webpack 5).

### Installation

```bash
pnpm add @nemo-ui/ui
# atau
npm install @nemo-ui/ui
```

Pastikan `react` dan `react-dom` versi 19 sudah ada di proyekmu, karena keduanya tidak dipasang otomatis.

### Import the stylesheet

Theming berjalan lewat CSS Custom Properties, jadi stylesheet harus dimuat **sekali** di entry aplikasi. Tanpa baris ini komponen tampil tanpa styling.

```tsx
import "@nemo-ui/ui/index.css";
```

**Vite / webpack** — letakkan di file entry, sebelum komponen dipakai:

```tsx
// src/main.tsx
import "@nemo-ui/ui/index.css";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);
```

**Next.js App Router** — global CSS hanya boleh di root layout:

```tsx
// app/layout.tsx
import "@nemo-ui/ui/index.css";
```

### Next.js / React Server Components

Entry paket ditandai `"use client"` saat build, sehingga komponennya bisa di-import langsung dari Server Component dan React akan merendernya di sisi client. Konsekuensinya semua ekspor bersifat client-only, termasuk util seperti `toCssVarMap`.

### Local development (repo ini)

Butuh Node.js >= 22 dan pnpm >= 11.

```bash
git clone https://github.com/garfieldvans/nemo-ui.git
cd nemo-ui
pnpm install
pnpm dev          # start playground
pnpm storybook    # open Storybook on port 6006
```

### Basic Usage

```tsx
// Wajib — CSS tidak di-attach otomatis oleh entry JS.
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

Nemo UI uses **CSS Custom Properties** for theming. Tokens are defined once in TypeScript (`src/theme/tokens.ts`); `src/styles/themes.scss` di-generate darinya lewat `pnpm tokens:build` dan diperiksa drift-nya di CI, jadi CSS statis dan `ThemeProvider` tidak bisa berbeda nilai.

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
| **Combobox**               | SCSS Module                | Multi-select with search, removable chips, keyboard navigation                                               |
| **FileUpload**             | SCSS Module                | Drag & drop or picker, file list, `accept` / `maxSize` / `maxFiles` validation                               |
| **DatePicker**             | SCSS Module                | Manual `dd/mm/yyyy` or `yyyy-mm-dd` input + calendar, keyboard navigation, `min` / `max`                     |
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
| **Table**                  | SCSS Module                | Generic `columns`/`data`, sorting, row selection, sticky header, align, striped, empty state                 |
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

Overlay behavior rules (Portal, modal vs non-modal, Escape, focus, scroll lock) live in [`packages/ui/src/styles/overlay-contract.md`](https://github.com/garfieldvans/nemo-ui/blob/main/packages/ui/src/styles/overlay-contract.md).

---

## Storybook

Interactive component explorer with **dark/light mode toggle** in the toolbar.

```bash
pnpm storybook        # dev server at http://localhost:6006
pnpm build-storybook  # static build → storybook-static/
```

Stories are located at `packages/ui/src/components/**/*.stories.tsx`. Build statisnya otomatis di-deploy ke GitHub Pages setiap push ke `main` (`.github/workflows/storybook-deploy.yml`).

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
| `pnpm clean`            | Remove all build artifacts                          |
| `pnpm format`           | Format with Prettier                                |
| `pnpm tokens:build`     | Regenerate `themes.scss` from `tokens.ts`           |
| `pnpm tokens:check`     | Verify `themes.scss` is in sync (used in CI)        |

---

## Project Structure

```
nemo-ui/
├── apps/
│   └── playground/               # Vite + React demo app
├── packages/
│   └── ui/                       # @nemo-ui/ui library
│       └── src/
│           ├── components/       # Button, Input, Typography (+ stories)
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

Token didefinisikan sekali di TypeScript, lalu dicerminkan ke CSS statis:

| Location                             | Purpose                                                                                |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| `packages/ui/src/theme/tokens.ts`    | **Source of truth** — `ThemeTokens` type, `defaultTheme`, `darkTheme`, `toCssVarMap()` |
| `packages/ui/src/styles/themes.scss` | **Generated** oleh `pnpm tokens:build`; jangan diedit manual                           |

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

- [x] Stabilisasi dan konsistensi perilaku overlay (Modal / Drawer / Popover / Menu / Tooltip)
- [ ] Penajaman dokumentasi komponen (props, contoh, aksesibilitas)
- [x] Sinkronisasi token tema: `themes.scss` di-generate dari `tokens.ts` dan diperiksa di CI

### Later

- [x] CI/CD pipeline + visual regression tests
- [x] Codegen: auto-generate `themes.scss` dari `tokens.ts`
- [ ] npm publish (`@nemo-ui/ui`)

---

## License

MIT — see [LICENSE](https://github.com/garfieldvans/nemo-ui/blob/main/packages/ui/LICENSE)

---

<div align="center">

Made with ❤️ by the Nemo UI team

</div>
