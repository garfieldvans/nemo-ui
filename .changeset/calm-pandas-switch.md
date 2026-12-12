---
"@nemo-ui/ui": minor
---

Wire the default font family through theme tokens so `ThemeProvider` applies it (overridable via `style`) and emits `--nemo-font-family`; give `Button` an 8px default radius via the radius-md token; and add a lightweight `LocaleProvider` with en-US as the default and id-ID available. Built-in component strings (close labels, pagination, picker/table/toast aria-labels) now follow the active locale, with DatePicker month/weekday names from `Intl.DateTimeFormat`.
