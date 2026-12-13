---
"@nemo-ui/ui": minor
---

Glass surfaces: add `--nemo-glass-*` theme tokens (blur, saturate, surface tint, border) with a mode-aware translucent surface, and apply the glass effect to surface components — Card (elevated/outlined), Modal, Drawer, Popover, Menu, Toast, Tooltip, Select/Combobox/DatePicker menus, and ScrollToTop. Filled/status controls (Button, Switch, Checkbox, Radio, Badge, Chip, Progress, Alert filled) stay solid so status colors keep their meaning. The Glass palette overrides the glass tint/border via `toThemeOverride()`.

Also fix the playground header theme picker: replace the packaged `Select` (large label + combobox, misaligned in the 60px header) with a compact native `<select>` at header height (32px).
