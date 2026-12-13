# @nemo-ui/ui

## 0.4.0

### Minor Changes

- bb6566a: Replace the internal inline SVG icon components with icons from `react-icons` (Feather set via `react-icons/fi`, now a runtime dependency). Component APIs and rendered sizes are unchanged; icons render with `aria-hidden` by default.

## 0.3.0

### Minor Changes

- ba3eb86: Wire the default font family through theme tokens so `ThemeProvider` applies it (overridable via `style`) and emits `--nemo-font-family`; give `Button` an 8px default radius via the radius-md token; and add a lightweight `LocaleProvider` with en-US as the default and id-ID available. Built-in component strings (close labels, pagination, picker/table/toast aria-labels) now follow the active locale, with DatePicker month/weekday names from `Intl.DateTimeFormat`.

## 0.2.0

### Minor Changes

- 9956749: Add six new components: `Breadcrumb`, `Accordion`, `Stepper`, `EmptyState`, `IconButton`, and `Chip`.

  - **Breadcrumb**: `nav > ol > li` trail driven by an `items[]` prop; the last item is always plain text with `aria-current="page"`, items with `href` render as links and without as buttons, separator is `aria-hidden`, supports `sm`/`md` sizes.
  - **Accordion**: `items[]` sections with `value`/`defaultValue`/`onChange` as `string[]`, single-open by default (`multiple` false) and collapsible by default; panels stay mounted with the `hidden` attribute when closed.
  - **Stepper**: `steps[]` with 0-based `current`/`defaultCurrent`/`onChange`; status (complete/current/upcoming) is derived per step with optional `error` override; only completed steps are buttons (click navigates back), the current step gets `aria-current="step"`; horizontal and vertical orientations.
  - **EmptyState**: presentational empty view with `title`, optional `description`, `icon` (wrapped `aria-hidden`), `action`, and `align` (`center`/`left`); no heading or live-region role so it never fights the host page.
  - **IconButton**: thin wrapper over `Button` reusing its `variant`/`color`/`size` types; the required `label` prop becomes the accessible name (`aria-label`) and, unless overridden, the native `title` tooltip; `type` defaults to `"button"` to avoid accidental form submits; square sizing follows the Button scale (32/40/48px).
  - **Chip**: tag/pill reusing the `Badge` color and size scales with `filled`/`outlined` variants; presentational by default, the label becomes an inner `<button type="button">` only when `onClick` is provided, and an optional sibling remove (×) button appears only when `onRemove` is provided (its accessible name comes from `removeLabel` or defaults to `Hapus <label>`), so there is never a `<button>` inside a `<button>`.

  Each component ships with unit tests, Storybook stories, axe accessibility coverage, and playground documentation.

### Patch Changes

- 3f83a22: Eliminate React warnings from floating, menu, and radio components: measure floating position in `useLayoutEffect` (no `act(...)` warnings or position flash), pass explicit keys when cloning flattened `Menu` children, keep `Radio` inside `RadioGroup` always controlled to avoid the uncontrolled-to-controlled transition, and pass `onChange` mocks in controlled `Checkbox`/`Switch` tests.

## 0.1.1

### Patch Changes

- b8d6baa: 0.1.1

## 0.1.0

### Minor Changes

- 548278c: Rilis publik pertama: 31 komponen dengan tema CSS variable, termasuk `ScrollToTop`, `DatePicker`
  rentang, pagination bawaan `Table`, dan antrean `ToastProvider`. Perbaikan aksesibilitas: peran
  `combobox` pada `DatePicker`, input file di luar area `role="button"` di `FileUpload`, serta jeda
  auto-dismiss `Toast` saat fokus keyboard.
