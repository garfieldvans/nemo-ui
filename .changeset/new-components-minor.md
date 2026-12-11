---
"@nemo-ui/ui": minor
---

Add six new components: `Breadcrumb`, `Accordion`, `Stepper`, `EmptyState`, `IconButton`, and `Chip`.

- **Breadcrumb**: `nav > ol > li` trail driven by an `items[]` prop; the last item is always plain text with `aria-current="page"`, items with `href` render as links and without as buttons, separator is `aria-hidden`, supports `sm`/`md` sizes.
- **Accordion**: `items[]` sections with `value`/`defaultValue`/`onChange` as `string[]`, single-open by default (`multiple` false) and collapsible by default; panels stay mounted with the `hidden` attribute when closed.
- **Stepper**: `steps[]` with 0-based `current`/`defaultCurrent`/`onChange`; status (complete/current/upcoming) is derived per step with optional `error` override; only completed steps are buttons (click navigates back), the current step gets `aria-current="step"`; horizontal and vertical orientations.
- **EmptyState**: presentational empty view with `title`, optional `description`, `icon` (wrapped `aria-hidden`), `action`, and `align` (`center`/`left`); no heading or live-region role so it never fights the host page.
- **IconButton**: thin wrapper over `Button` reusing its `variant`/`color`/`size` types; the required `label` prop becomes the accessible name (`aria-label`) and, unless overridden, the native `title` tooltip; `type` defaults to `"button"` to avoid accidental form submits; square sizing follows the Button scale (32/40/48px).
- **Chip**: tag/pill reusing the `Badge` color and size scales with `filled`/`outlined` variants; presentational by default, the label becomes an inner `<button type="button">` only when `onClick` is provided, and an optional sibling remove (×) button appears only when `onRemove` is provided (its accessible name comes from `removeLabel` or defaults to `Hapus <label>`), so there is never a `<button>` inside a `<button>`.

Each component ships with unit tests, Storybook stories, axe accessibility coverage, and playground documentation.
