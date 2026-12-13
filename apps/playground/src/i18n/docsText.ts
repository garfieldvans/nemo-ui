import type { Locale } from "@nemo-ui/ui";
import type { ComponentDoc } from "../docs/types";

/** Overlay terjemahan per slug: hanya field prosa yang bahasa-dependen. */
export interface DocText {
  summary?: string;
  examples?: Record<string, { title?: string; description?: string; code?: string }>;
  props?: Record<string, string>;
  sections?: Record<string, Record<string, string>>;
  notes?: string[];
}

const en: Record<string, DocText> = {
  button: {
    summary: "A button with three visual variants and five semantic colors for triggering actions.",
    examples: {
      variants: {
        title: "Variants",
        description:
          "Use filled for the primary action, outlined for secondary actions, and text for tertiary actions.",
        code: `<Button>Save</Button>\n<Button variant="outlined">Save draft</Button>\n<Button variant="text">Cancel</Button>`,
      },
      colors: {
        title: "Colors",
        description:
          "Semantic colors follow the theme tokens, so they stay readable in both light and dark mode.",
      },
      sizes: { title: "Sizes & disabled" },
    },
    props: {
      variant: "Visual weight of the button.",
      color: "Semantic color of the button.",
      size: "Height and padding of the button.",
      children: "Button label.",
      disabled: "Disables the button (native attribute).",
    },
    notes: [
      "Button forwards all native <button> attributes, including onClick, type, aria-*, and style.",
    ],
  },
  "icon-button": {
    summary:
      "A square icon-only button built on Button, with a required accessible name from the label prop.",
    examples: {
      variants: {
        title: "Variants",
        description:
          "Variants and colors match Button exactly; icons are given aria-hidden because the label already conveys the button's meaning.",
        code: `<IconButton label="Add">{icon}</IconButton>\n<IconButton label="Delete" variant="outlined" color="secondary">{icon}</IconButton>\n<IconButton label="Add (text)" variant="text">{icon}</IconButton>`,
      },
      sizes: {
        title: "Sizes & disabled",
        description:
          "Sizes follow the Button scale (sm/md/lg = 32/40/48px) and the svg icon is scaled to match.",
        code: `<IconButton label="Add small" size="sm">{icon}</IconButton>\n<IconButton label="Add medium" size="md">{icon}</IconButton>\n<IconButton label="Add large" size="lg">{icon}</IconButton>\n<IconButton label="Add (disabled)" disabled>{icon}</IconButton>`,
      },
    },
    props: {
      label:
        "Accessible name — used as aria-label and, when title is not provided, also as title (native tooltip). Required.",
      children: "The icon to display; give the icon svg aria-hidden.",
      variant: "Visual weight of the button, same as Button.",
      color: "Semantic color of the button, same as Button.",
      size: "Square size of the button: sm/md/lg = 32/40/48px.",
      type: "Prevents accidental form submission; override explicitly when needed.",
      title: "Native tooltip. Defaults to the label.",
      disabled: "Disables the button (native attribute).",
    },
    notes: [
      "IconButton forwards all native <button> attributes to Button, including onClick, aria-*, and style; explicit aria-label and title always win over label.",
      "Put aria-hidden on the icon svg so screen readers only read the accessible name from label.",
    ],
  },
  badge: {
    summary: "A small label for status, category, or count on other content.",
    examples: {
      colors: { title: "Colors" },
      variants: { title: "Variants & sizes" },
    },
    props: {
      children: "Badge content. Leave empty when using the dot variant (dot badge).",
      color: "Semantic color of the badge.",
      variant: "Visual style of the badge.",
      size: "Badge size.",
    },
  },
  avatar: {
    summary: "A user representation as an image or name initials, with group stack support.",
    examples: {
      basic: {
        title: "Sizes, shapes & colors",
        code: `<Avatar name="Andi Pratama" color="primary" />\n<Avatar name="Budi Santoso" color="success" size="lg" />\n<Avatar\n  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop"\n  alt="Profile photo"\n/>\n<Avatar shape="square" name="Nemo UI" size="lg" />`,
      },
      group: {
        title: "AvatarGroup",
        description:
          "Excess avatars are collapsed into a counter. Control the maximum with the max prop.",
      },
    },
    props: {
      src: "Image URL. If it fails to load, the name initials are used.",
      alt: "Alternative text for the image.",
      name: "User name — used for the initials and aria-label.",
      size: "Avatar size.",
      shape: "Avatar shape.",
      color: "Initials background color.",
    },
    sections: {
      AvatarGroup: {
        children: "List of Avatars in the group.",
        max: "Number of avatars shown before the rest become a counter.",
        size: "Size of every avatar in the group.",
      },
    },
  },
  card: {
    summary: "A content container with optional header, body, and footer for grouping information.",
    examples: {
      basic: {
        title: "Complete card",
        code: `<Card style={{ maxWidth: 360 }}>\n  <CardHeader\n    title="Account settings"\n    subtitle="Manage profile and security"\n    action={<Badge color="success">Active</Badge>}\n  />\n  <CardBody>\n    Account info has been updated.\n  </CardBody>\n  <CardFooter>\n    <Button size="sm">Save</Button>\n    <Button size="sm" variant="text">Cancel</Button>\n  </CardFooter>\n</Card>`,
      },
      variants: { title: "Variants" },
    },
    props: {
      variant: "Surface style of the card.",
      padding: "Inner padding of the card.",
      rounded: "Corner radius of the card.",
      as: "Replacement HTML element.",
    },
    sections: {
      CardHeader: {
        title: "Card title.",
        subtitle: "Supporting text under the title.",
        action: "Slot on the right side of the header, e.g. a badge or menu.",
      },
      "CardBody & CardFooter": {
        children: "Main content (body) or action row (footer).",
      },
    },
  },
  divider: {
    summary: "A horizontal or vertical separator line between groups of content.",
    examples: {
      basic: {
        title: "Horizontal & vertical",
        code: `<Stack direction="column" spacing={3}>\n  <span>First section</span>\n  <Divider />\n  <span>Second section</span>\n</Stack>\n\n<div style={{ display: "flex", alignItems: "center", gap: 12, height: 32 }}>\n  <span>Left</span>\n  <Divider orientation="vertical" />\n  <span>Right</span>\n</div>`,
      },
    },
    props: {
      orientation: "Direction of the separator line.",
      color: "Strength of the line color.",
    },
  },
  stack: {
    summary:
      "A single-axis layout with consistent spacing, optionally with dividers between items.",
    examples: {
      column: {
        title: "Vertical with divider",
        code: `<Stack direction="column" spacing={3} divider={<Divider />}>\n  <span>First row</span>\n  <span>Second row</span>\n  <span>Third row</span>\n</Stack>`,
      },
      row: { title: "Horizontal & wrap" },
    },
    props: {
      direction: "Direction of the main axis.",
      spacing:
        "Spacing between items. Numbers use the token spacing scale (0–24); strings are used as-is.",
      align: "Alignment on the cross axis.",
      justify: "Alignment on the main axis.",
      wrap: "Allow items to wrap onto the next line when space runs out.",
      divider: "Separator element inserted between items.",
      as: "Replacement HTML element.",
    },
  },
  typography: {
    summary:
      "Text primitives with a typographic scale and semantic colors already tuned for contrast.",
    examples: {
      scale: {
        title: "Scale",
        code: `<Typography variant="h2">Section heading</Typography>\n<Typography variant="h3">Sub heading</Typography>\n<Typography variant="body">Body paragraph...</Typography>\n<Typography variant="bodySmall">Supporting text</Typography>\n<Typography variant="caption" color="neutral">Caption</Typography>\n<Typography variant="overline" color="neutral">Overline</Typography>`,
      },
      colors: { title: "Semantic colors" },
    },
    props: {
      variant: "Typographic scale.",
      color:
        "Semantic color. It is blended with the canvas text color to pass AA contrast in both modes.",
      as: "Replacement HTML element (e.g. h1, p, label).",
      align: "Text alignment.",
      htmlFor: "Forwarded to the htmlFor attribute when rendered as a label.",
    },
  },
  table: {
    summary:
      "A generic data table with custom columns, sorting, row selection, sticky headers, and an empty state.",
    examples: {
      basic: { title: "Custom columns" },
      sorting: {
        title: "Sorting",
        description:
          "Add `sortable` to a column. Clicking the header cycles asc → desc → original order; `sortValue` provides the comparison value (e.g. a number, not text).",
      },
      selection: {
        title: "Row selection",
        description:
          "`selectable` adds a per-row checkbox plus a “select all” checkbox in the header. Use `defaultSelectedKeys` for the initial selection or `selectedKeys` + `onSelectionChange` for controlled mode.",
      },
      sticky: {
        title: "Sticky header",
        description:
          "Combining `stickyHeader` and `maxHeight` keeps the header visible while the table body scrolls.",
      },
      pagination: {
        title: "Sorting + built-in pagination",
        description:
          "The `pagination` prop adds page navigation plus a row summary below the table. Without `pageCount`, Table sorts, slices, and shows the active page itself — callers don't need to wire up Pagination manually. Every sort change in this example returns to page 1.",
      },
      "server-pagination": {
        title: "Server-side pagination",
        description:
          "Provide `pageCount` (and optionally `total`) so Table stops slicing data itself: send only one page from the server, then update the page via `onChange`.",
      },
      empty: { title: "Empty state" },
    },
    props: {
      columns: "Column definitions: key, header, optional render, align, and width.",
      data: "The data rows to display.",
      pagination:
        "Enable built-in pagination: page/defaultPage, pageSize (default 10), pageCount + total for server mode, onChange, size, ariaLabel. Without pageCount, data is sliced on the client after sorting.",
      rowKey: "Unique React key for each row.",
      caption: "Table caption, also read by screen readers.",
      striped: "Alternating colors for even rows.",
      size: "Row density.",
      emptyText: "Message shown when the data is empty.",
      sortable: "Makes the column header clickable to sort.",
      sortValue: "Custom comparison value; defaults to the field matching the column key.",
      sort: "Controlled order. When provided (including null), Table keeps no order of its own, which suits server-side sorting.",
      defaultSort: "Initial order in uncontrolled mode.",
      onSortChange:
        "Called whenever the order changes; null when returning to the original data order.",
      selectable: "Shows a checkbox column plus a select-all checkbox in the header.",
      "selectedKeys / defaultSelectedKeys":
        "Selected row keys (controlled) or the initial selection.",
      onSelectionChange: "Called with the list of selected keys whenever the selection changes.",
      stickyHeader: "Keeps the header stuck at the top while scrolling.",
      maxHeight: "Maximum height of the table area so vertical scrolling is active.",
    },
    notes: [
      "Without `pageCount`, `pagination` slices data on the client after sorting; provide `pageCount` (and `total`) when data is already sliced on the server.",
      "“Select all rows” only applies to rows on the active page, and the `index` number in render/rowKey follows the global position in the dataset.",
    ],
  },
  input: {
    summary:
      "A single-line text field with label, validation status, icons, affixes, and a clear button.",
    examples: {
      basic: { title: "Basic" },
      variants: { title: "Variants" },
      status: { title: "Validation status" },
      adornments: { title: "Icons, affixes & clearable" },
      sizes: { title: "Sizes" },
    },
    props: {
      variant: "Surface style of the field.",
      size: "Size of the field.",
      label: "Label above the field.",
      helperText: "Helper text below the field.",
      status: "Validation status that controls border color and message.",
      error: "Error message that also activates the error status.",
      warning: "Warning message that also activates the warning status.",
      success: "Success message that also activates the success status.",
      fullWidth: "Makes the field fill the container width.",
      leftIcon: "Icon on the left side of the field.",
      rightIcon: "Icon on the right side of the field.",
      rightIconAction: "Makes the rightIcon clickable as a button (e.g. a password toggle).",
      prefix: "Static affix before the input text.",
      suffix: "Static affix after the input text.",
      clearable: "Shows a button to clear the value.",
      floatingLabel: "Floating label inside the field when empty.",
    },
    notes: [
      "All native <input> attributes are forwarded, including value, onChange, type, name, required, and disabled.",
    ],
  },
  textarea: {
    summary: "A multi-line text field with a character counter and the same styling as Input.",
    examples: {
      basic: { title: "Basic" },
      status: { title: "Variants & status" },
    },
    props: {
      variant: "Surface style of the field.",
      size: "Size of the field.",
      label: "Label above the field.",
      helperText: "Helper text below the field.",
      status: "Validation status that controls border color and message.",
      error: "Error message that also activates the error status.",
      warning: "Warning message that also activates the warning status.",
      success: "Success message that also activates the success status.",
      fullWidth: "Makes the field fill the container width.",
      rows: "Initial number of textarea rows.",
      maxLength: "Character limit.",
      showCount: "Shows the character counter in the bottom-right corner.",
      clearable: "Shows a button to clear the value.",
    },
  },
  select: {
    summary: "A single-value picker with search support, value clearing, and validation status.",
    examples: {
      basic: { title: "Basic" },
      controlled: {
        title: "Controlled",
        description:
          "onChange receives the value (string), not an event — so Select works easily with plain state.",
      },
      searchable: { title: "Searchable & clearable" },
      status: { title: "Status" },
    },
    props: {
      options: "Option list: value, label, plus optional description/disabled.",
      value: "Selected value in controlled mode.",
      defaultValue: "Initial value in uncontrolled mode.",
      onChange: "Called with the value of the selected option.",
      placeholder: "Text shown when there is no value yet.",
      searchable: "Shows a search field inside the options panel.",
      clearable: "Shows a button to clear the selection.",
      variant: "Surface style of the field.",
      size: "Size of the field.",
      status: "Validation status.",
      label: "Label above the field.",
      "error / warning / success": "Validation message that also sets the related status.",
      disabled: "Disables the select.",
      fullWidth: "Makes the select fill the container width.",
    },
  },
  checkbox: {
    summary: "A checkbox with label, indeterminate state, and semantic colors.",
    examples: {
      basic: { title: "Basic" },
      colors: { title: "Colors & error" },
    },
    props: {
      label: "Label clicked to toggle the value.",
      checked: "Controlled value.",
      defaultChecked: "Initial value in uncontrolled mode.",
      indeterminate: "Shows the partially-selected state.",
      color: "Color of the box when selected.",
      size: "Size of the checkbox.",
      error: "Error message below the label.",
      helperText: "Helper text below the label.",
    },
    notes: [
      'Checkbox forwards native <input type="checkbox"> attributes, including onChange and name.',
    ],
  },
  radio: {
    summary: "Single choice within a group — vertical and horizontal RadioGroup available.",
    examples: {
      group: {
        title: "RadioGroup",
        description: "RadioGroup manages the value and name attribute for every Radio inside it.",
      },
      orientation: { title: "Horizontal & disabled" },
    },
    props: {
      value: "Radio value (required, used as identifier).",
      label: "Radio label.",
      color: "Color of the dot when selected.",
      size: "Size of the radio.",
      error: "Error message below the label.",
    },
    sections: {
      RadioGroup: {
        name: "Native group name shared by all Radios.",
        value: "Selected value (controlled).",
        defaultValue: "Initial value (uncontrolled).",
        onChange: "Called when the selection changes.",
        orientation: "Layout direction of the radios.",
        label: "Group label.",
        disabled: "Disables every radio in the group.",
        error: "Error message for the group.",
      },
    },
  },
  switch: {
    summary:
      "An on/off toggle for settings that take effect immediately, with label and helper text.",
    examples: {
      basic: { title: "Basic" },
      controlled: { title: "Controlled" },
    },
    props: {
      label: "Label clicked to toggle the value.",
      checked: "Controlled value.",
      defaultChecked: "Initial value in uncontrolled mode.",
      color: "Track color when active.",
      size: "Size of the switch.",
      error: "Error message below the label.",
      helperText: "Helper text below the label.",
    },
    notes: ['Switch uses <input type="checkbox" role="switch"> so it stays keyboard-operable.'],
  },
  "form-field": {
    summary:
      "A wrapper for label, control, and helper/validation messages with vertical or horizontal layout.",
    examples: {
      vertical: { title: "Vertical" },
      horizontal: { title: "Horizontal" },
      error: { title: "Error" },
    },
    props: {
      label: "Label for the control inside it.",
      htmlFor: "Id of the control so clicking the label focuses the field.",
      children: "Form control (Input, Select, etc.).",
      required: "Shows the required marker on the label.",
      error: "Error message below the control.",
      helperText: "Helper text below the control.",
      layout: "Position of the label relative to the control.",
      width: "Width of the FormField.",
    },
  },
  combobox: {
    summary: "A multi-value picker with search, removable chips, and keyboard navigation.",
    examples: {
      basic: {
        title: "Multi-select with search",
        description:
          "The value is stored as an array of strings. Click an option to add/remove it, type to filter.",
      },
      controlled: {
        title: "Controlled",
        description:
          "onChange receives the array of selected values, making it easy to sync with state or the chip count.",
      },
      async: {
        title: "Async search",
        description:
          "Set `filter={false}` so the list is not re-filtered on the client, fetch from `onQueryChange`, and show `loading` while data loads. Selected options stay visible as chips even when later search results don't include them.",
      },
      status: { title: "Disabled options & status" },
    },
    props: {
      options: "Option list: value, label, plus optional description/disabled.",
      "value / defaultValue":
        "Selected values (controlled) or the initial selection (uncontrolled).",
      onChange: "Called with all selected values whenever the selection changes.",
      onOpenChange: "Called when the options panel opens or closes.",
      onQueryChange: "Called whenever the search text changes.",
      emptyText: "Message shown when the search finds no options.",
      filter:
        "Filters options against the search text on the client. Disable when options are already filtered on the server.",
      loading: "Shows a loading row instead of the option list, and prevents selection via Enter.",
      loadingText: "Text on the loading row.",
      placeholder: "Text shown when there is no value and the search is empty.",
      variant: "Surface style of the field.",
      size: "Size of the field.",
      status: "Validation status.",
      label: "Label above the field.",
      "error / warning / success / helperText":
        "Validation message (also sets the status) and helper text below the field.",
      disabled: "Disables the field and prevents the panel from opening.",
      name: "Generates one hidden input per value so the values are submitted with the form.",
      fullWidth: "Makes the field fill the container width.",
    },
    notes: [
      "Backspace on an empty input removes the last chip, and the panel stays open after selecting — typical multi-select behavior.",
      "For a single choice, use Select.",
      "Async search only needs onQueryChange + filter={false} + loading; chip labels are kept from options that have appeared so they don't disappear when server results change.",
    ],
  },
  "file-upload": {
    summary:
      "An upload area with drag & drop or a file picker, a removable file list, and type, size, and count validation.",
    examples: {
      basic: {
        title: "Drag & drop or pick a file",
        description:
          "Click the upload area to open the file picker, or drag files onto it. Each file shows its size and a remove button.",
      },
      limits: {
        title: "accept, maxSize & maxFiles validation",
        description:
          "Files that fail validation don't enter the list and are reported via onReject, so you can show your own reason.",
      },
      "upload-progress": {
        title: "Per-file upload status",
        description:
          "Return `{ status, progress, message }` from `getFileStatus` to show a progress bar, a done mark, or a failure message on the related file row. While `uploading`, the remove button is disabled so uploads aren't cut off mid-way.",
      },
      status: { title: "Status & disabled" },
    },
    props: {
      accept:
        'Native accept attribute (e.g. ".pdf,image/*"). Also used to filter drag & drop results.',
      multiple: "Allow more than one file; when false, a new file replaces the old one.",
      maxSize: "Per-file size limit in bytes.",
      maxFiles: "Limit on the number of stored files.",
      "value / defaultValue": "File list (controlled) or initial files (uncontrolled).",
      onChange: "Called with the latest file list after adding or removing files.",
      onReject: "Receives rejected files with their reason: type, size, or count.",
      getFileStatus:
        "Per-file upload status. status: uploading | success | error; progress 0–100 for the progress bar; message becomes the note or failure reason. Without a value, the file row looks normal.",
      "dropText / hint": "Main text and small hint inside the upload area.",
      name: "Name for the native file input so files are submitted with the form.",
      "label / required / helperText": "Label, required marker, and helper text of the field.",
      "error / warning / success":
        "Validation message that also activates the related status color.",
      disabled: "Disables the upload area and remove buttons.",
      fullWidth: "Makes the field fill the container width.",
    },
    notes: [
      "Drag & drop files are copied into the native file input, so submitting a plain form still carries every selected file.",
      "getFileStatus is called per file on every render, so keep upload progress in caller state and let the component display it.",
    ],
  },
  "date-picker": {
    summary:
      "A date picker with manual input and a localized calendar, complete with min/max bounds and range mode.",
    examples: {
      basic: {
        title: "Manual input + calendar",
        description:
          "Dates can be typed (dd/mm/yyyy) then Enter, or picked from the calendar. Arrow keys move day focus; Enter selects.",
      },
      controlled: {
        title: "Controlled",
        description:
          "onChange receives a Date object (or null when cleared), so the value is easy to reformat outside the component.",
      },
      "date-range": {
        title: "Date range mode",
        description:
          'Set `mode="range"` to pick a period. Click the start date then the end date; the range is always normalized even when picked in reverse. Manual input accepts "start – end" and the stored range is sent via two hidden inputs sharing the same `name`.',
      },
      range: {
        title: "Min & max bounds",
        description: "Days outside the range cannot be picked from the calendar or typed in.",
      },
      status: { title: "Format, status & disabled" },
    },
    props: {
      mode: "Single-date or date-range selection mode.",
      "value / defaultValue":
        "Selected date (controlled) or initial value (uncontrolled). In range mode the value is `{ start, end }`.",
      onChange:
        "Called when a date/range is picked, typed validly, or cleared. The callback type follows the mode.",
      format: "Display format and manual-input parsing.",
      "min / max": "Bounds of selectable dates.",
      weekStartsOn: "First day of the week: 0 Sunday, 1 Monday.",
      placeholder: "Input placeholder; defaults to the format.",
      variant: "Surface style of the field.",
      size: "Size of the field.",
      "status / error / warning / success / helperText":
        "Validation status and messages below the field.",
      clearable: "Shows a button to clear the date.",
      "disabled / readOnly": "Disables interaction, or only prevents value changes.",
      name: "Hidden input holding the date as yyyy-mm-dd so it is submitted with the form.",
      fullWidth: "Makes the field fill the container width.",
    },
    notes: [
      "Dates are computed at local midnight; this component picks dates only, not times.",
      "Range mode always sends start ≤ end; the first click only marks the start date and the calendar stays open for the end date.",
      'Manual range input uses the " – " separator (also accepts "-" or "s/d" surrounded by spaces), e.g. 01/11/2026 – 14/11/2026.',
    ],
  },
  alert: {
    summary: "A prominent contextual message for success, info, warning, or error status.",
    examples: {
      tones: { title: "Tone" },
      filled: { title: "Filled & action" },
    },
    props: {
      tone: "Message tone — determines the icon and color.",
      children: "Message content.",
      title: "Short title above the message body.",
      variant: "Soft or fully-colored background.",
      closable: "Shows a close button.",
      onClose: "Called when the close button is pressed.",
      action: "Action slot on the right side of the message.",
      icon: "Custom icon; defaults to the tone.",
      role: "ARIA role; the default is chosen from the tone.",
    },
  },
  toast: {
    summary:
      "Temporary notifications that appear in a corner of the screen, triggered via the useToast hook.",
    examples: {
      usage: {
        title: "Usage",
        description:
          "Wrap your app with ToastProvider once, then call useToast from any component inside it.",
      },
      queue: {
        title: "One-by-one queue",
        description:
          "With `queue`, only one toast shows at a time. The next toast's timer only starts when it actually appears, so messages can't expire while waiting. `maxToasts` caps the total queue and drops the oldest.",
      },
    },
    props: {
      placement: "Position of the toast stack in the viewport (ToastProvider).",
      maxToasts:
        "Number of stored toasts; in stack mode those are the visible ones, in queue mode including those still waiting.",
      queue:
        "Shows one toast at a time; the rest wait and rise after the active toast closes (manually or auto-dismiss).",
    },
    sections: {
      useToast: {
        "toast.show(options)": "Shows a toast with full options; returns the id.",
        "toast.success / info / warning / error": "Shortcuts to show a toast with a specific tone.",
        "toast.dismiss(id)": "Dismisses one toast by id.",
        "toast.dismissAll()": "Dismisses every visible toast.",
      },
      ToastOptions: {
        title: "Toast title.",
        message: "Supporting message body.",
        tone: "Tone for toast.show.",
        action: "Optional action slot.",
        closable: "Shows a close button.",
        duration: "Auto-close duration in ms. 0 = never closes by itself.",
      },
    },
    notes: [
      "Queue mode (`queue`) suits action-result notifications that must not pile up; the default mode stacks so several messages can be read at once.",
      "In queue mode, auto-dismiss only starts when a toast rises into view, so waiting messages don't disappear first.",
    ],
  },
  progress: {
    summary: "A progress indicator as a line or ring, with an indeterminate mode.",
    examples: {
      line: { title: "Line" },
      circle: { title: "Circle" },
    },
    props: {
      value: "Current progress value.",
      max: "Maximum value.",
      variant: "Shape of the indicator.",
      size: "Thickness/size of the indicator.",
      color: "Indicator color.",
      indeterminate: "Animation without a definite value (e.g. while loading).",
      showValue: "Shows the percentage.",
      label: "Accessible label for the indicator.",
    },
  },
  skeleton: {
    summary: "A grey placeholder that mimics content shape while data loads.",
    examples: {
      text: { title: "Text" },
      shapes: { title: "Shapes" },
    },
    props: {
      variant: "Placeholder shape.",
      width: "Element width (number = px).",
      height: "Element height (number = px).",
      lines: "Number of rows for the text variant.",
      animation: "Loading animation.",
      label: "Text for screen readers (aria-label).",
    },
  },
  spinner: {
    summary: "A spinning loading indicator for short processes.",
    examples: {
      sizes: { title: "Sizes" },
      colors: { title: "Colors" },
    },
    props: {
      size: "Spinner size.",
      color: "Spinner color.",
      label: "Accessible label (role=status).",
    },
  },
  "empty-state": {
    summary:
      "A presentational placeholder for empty states — no data, no search results, or a still-empty list.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "Just provide title and description; the action slot usually holds a <Button> for the next step.",
      },
      "with-icon": {
        title: "With icon",
        description:
          "The icon slot is always wrapped in aria-hidden — the surrounding content (title/description) carries the meaning.",
      },
      "left-aligned": { title: "Left aligned" },
    },
    props: {
      title: "Main title — rendered as bold text (not a heading).",
      description: "Supporting text below the title.",
      icon: "Illustration icon above the title, hidden from assistive technology.",
      action: "Action slot below the description, e.g. <Button>Add data</Button>.",
      align: "Content alignment.",
      "className / style": "Extra display tweaks for the container.",
    },
    notes: [
      'EmptyState intentionally has no role — the calling page decides whether this state needs announcing (e.g. role="status" on the wrapper).',
      "The title is not a heading either, so the page heading hierarchy stays intact; wrap it in your own heading element when EmptyState is the main page content.",
    ],
  },
  chip: {
    summary:
      "A short pill label reusing the Badge colors — presentational, clickable, or removable with an accessibly-labelled (×) button.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "Without onClick and onRemove, Chip is presentational like Badge — its label is plain text, not a fake <button>.",
      },
      removable: {
        title: "Removable",
        description:
          'onRemove shows a (×) button as a sibling of the label — clicking remove does not select the chip. Its accessible name comes from removeLabel, or automatically "Remove <label>" when children is a string.',
      },
      clickable: { title: "Clickable & disabled" },
    },
    props: {
      children: "Chip label.",
      color: "Chip color — reuses the Badge color scale.",
      variant: "Fully-colored background or transparent with a colored border.",
      size: "Chip size.",
      onClick:
        'When provided, the chip label renders as <button type="button"> and is clickable; without onClick the chip is presentational.',
      onRemove: "When provided, a remove (×) button appears next to the label.",
      removeLabel:
        'Accessible name of the remove button. Defaults to "Remove <label>" from string children; set explicitly when the chip label is ambiguous.',
      disabled: "Disables chip clicks and the remove button.",
      "className / style": "Extra display tweaks for the chip wrapper.",
    },
    notes: [
      "Chip never renders a <button> inside a <button>: the outer wrapper is always a <span>, and label and remove button are siblings. Clicking (×) also stops propagation so it can't trigger the chip's onClick.",
      "The (×) icon is always aria-hidden — meaning is conveyed by removeLabel, following the IconButton pattern.",
    ],
  },
  tabs: {
    summary: "Splits related content into selectable panels, with arrow-key keyboard navigation.",
    examples: {
      line: { title: "Line" },
      pill: { title: "Pill" },
      controlled: { title: "Controlled" },
    },
    props: {
      items: "Tab list: value, label, optional content, and optional disabled.",
      value: "Active tab in controlled mode.",
      defaultValue: "Initial active tab; defaults to the first non-disabled item.",
      onChange: "Called when the tab changes.",
      variant: "Tablist style.",
      size: "Tab size.",
      ariaLabel: "Accessible name of the tablist.",
    },
  },
  pagination: {
    summary:
      "Page navigation with a number window around the active page and jump-to-first/last buttons.",
    examples: {
      basic: { title: "Basic" },
      uncontrolled: { title: "Uncontrolled" },
    },
    props: {
      page: "Active page (1-based) for controlled mode.",
      defaultPage: "Initial active page for uncontrolled mode.",
      pageCount: "Total number of pages.",
      onChange: "Called when the page changes.",
      siblingCount: "Number of pages left and right of the active page.",
      size: "Size of the page buttons.",
      ariaLabel: "Accessible name of the navigation.",
    },
  },
  menu: {
    summary:
      "An action menu opened from a trigger button, with keyboard navigation and divider items.",
    examples: {
      basic: { title: "Basic" },
      "as-child": { title: "asChild" },
    },
    props: {
      trigger:
        "Trigger content; a string renders an internal button, an element renders as-is inside a thin host.",
      asChild:
        "Makes the trigger itself the trigger element without a wrapper; the trigger's ref and click handler are preserved.",
      children: "List content: Menu.Item, Menu.Divider, or other elements.",
      open: "Controlled open state; without it the menu manages its own state.",
      onOpenChange: "Called when the menu opens or closes.",
      placement: "Position of the list relative to the trigger.",
      offset: "Distance of the list from the trigger (px).",
      ariaLabel: "Accessible name of the list (role=menu).",
    },
    sections: {
      "Menu.Item": {
        label: "Item text.",
        icon: "Icon on the left side of the item.",
        disabled: "Disables the item.",
        onSelect: "Called when the item is selected (click, Enter, or Space).",
      },
      "Menu.Divider": {
        "—": "Separator line between item groups.",
      },
    },
  },
  "scroll-to-top": {
    summary: "A floating button that appears after scrolling and returns the view to the top.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "The button only renders once the scroll position passes `threshold`, then smoothly scrolls the window back to the top. Because this component works on the window, this documentation page uses one global instance in the bottom-right corner — scroll this page to see it.",
      },
    },
    props: {
      threshold: "Minimum scroll distance (px) before the button appears.",
      position: "Corner the button sticks to.",
      size: "Button size.",
      label: "Accessible name of the button; becomes visible text when `showLabel` is on.",
      showLabel: "Shows the label text next to the icon.",
      smooth: "Smooth scrolling; automatically disabled when the user prefers reduced motion.",
      icon: "Custom icon replacing the default arrow.",
      onClick: "Called every time the button is clicked, after scrolling starts.",
      "className / style": "Extra display tweaks for the button.",
    },
    notes: [
      "This button is used across this playground (bottom-right corner, `threshold={600}`) since it is imported straight from `@nemo-ui/ui`.",
      "This component watches window scroll (not a specific container) and only renders past `threshold`, so it never leaves a hidden tab stop behind.",
      "The entrance animation and smooth scrolling are automatically disabled when the user enables prefers-reduced-motion.",
    ],
  },
  breadcrumb: {
    summary:
      "A hierarchical navigation trail showing the user's position inside the page structure.",
    examples: {
      basic: {
        title: "Basic",
        description:
          'The last item is always the current page: rendered as text with aria-current="page", not a link — its href is ignored.',
      },
      sizes: { title: "Sizes & separator" },
      buttons: {
        title: "Without href (buttons)",
        description: "Items without href render as buttons for SPA navigation via onClick.",
      },
    },
    props: {
      items: "Item list: label, optional href, optional onClick, and optional disabled.",
      separator: "Visual separator between items; always rendered aria-hidden.",
      size: "Text size and item spacing.",
      ariaLabel: "Accessible name of the nav element.",
      "className / style": "Extra display tweaks for the nav.",
    },
    notes: [
      "The rendered structure is nav > ol > li, so the trail order stays readable as a list for screen readers.",
      "A disabled item with an href stays visually-semantically clickable via aria-disabled; filter navigation in onClick when needed.",
    ],
  },
  accordion: {
    summary:
      "Disclosure panels that open and close per section, suited to FAQ and grouped settings.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "By default only one panel is open at a time, and the open panel may be clicked again to close it.",
      },
      multiple: { title: "Multiple & plain" },
      controlled: { title: "Controlled" },
    },
    props: {
      items: "Panel list: unique value, title, optional content, and optional disabled.",
      value: "Open panel values for controlled mode.",
      defaultValue: "Initially open panels in uncontrolled mode.",
      onChange: "Called with the list of open values whenever a panel changes.",
      multiple: "Allow more than one open panel; off means at most one.",
      collapsible: "Allow closing the open panel in single mode.",
      variant: "Border style between panels.",
      "className / style": "Extra display tweaks for the accordion container.",
    },
    notes: [
      'Each panel header is a button inside an h3 with aria-expanded and aria-controls; panels use role="region" and the hidden attribute when closed.',
      "Closed panels stay in the DOM (hidden attribute), so their content is not read by screen readers while closed — unlike a full unmount.",
      "In controlled mode without multiple, pass an array with at most one value; Accordion does not trim the array you pass.",
    ],
  },
  stepper: {
    summary:
      "A sequential step indicator for wizards and checkout flows, with complete, current, and upcoming states.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "Status derives from current (0-based): smaller index = complete, equal = current, larger = upcoming.",
      },
      controlled: {
        title: "Controlled — click a completed step",
        description:
          "Only complete steps become buttons; clicking calls onChange to go back to that step. Current and upcoming steps are not controls.",
      },
      vertical: { title: "Vertical & error status" },
    },
    props: {
      steps: "Step list: label, optional description, and optional status override.",
      current: "Active step index (0-based) for controlled mode.",
      defaultCurrent: "Initial active step index in uncontrolled mode.",
      onChange: "Called when a complete step is clicked to go back to it.",
      orientation: "Layout direction of the steps.",
      "className / style": "Extra display tweaks for the step list.",
    },
    sections: {
      StepperStep: {
        label: "Step name.",
        description: "Small text below the label.",
        status: "Status override; without it, status derives from the index against current.",
      },
    },
    notes: [
      'The current step gets aria-current="step". The data-status attribute on the li can be used for styling or testing.',
      "Advancing to the next step is not Stepper's job — the caller changes current via onChange or its own state.",
    ],
  },
  modal: {
    summary:
      "A centered dialog for tasks needing full attention, with focus trap and Escape-to-close.",
    examples: {
      basic: {
        title: "Basic",
        description:
          "Modal is a controlled component: visibility is driven by open and onOpenChange.",
      },
    },
    props: {
      open: "Visibility state of the modal.",
      onOpenChange: "Called when the modal opens or closes.",
      children: "Modal content.",
      title: "Modal title (used as aria-labelledby).",
      description: "Text below the title.",
      size: "Maximum panel width: 400 / 480 / 640 px.",
      footer: "Action slot below the panel, right-aligned.",
      closeOnOverlay: "Closes when the backdrop is clicked.",
      closeOnEsc: "Closes when the Escape key is pressed.",
    },
  },
  drawer: {
    summary:
      "A panel that slides in from a screen edge for supporting content without leaving the page.",
    examples: {
      placement: { title: "Placement" },
    },
    props: {
      open: "Visibility state of the drawer.",
      onOpenChange: "Called when the drawer opens or closes.",
      children: "Drawer content.",
      placement: "Side the panel appears from.",
      size: "Width 320/400/480 px for left-right, height 240/320/400 px for top-bottom.",
      title: "Panel title.",
      footer: "Action slot below the panel.",
      closeOnOverlay: "Closes when the backdrop is clicked.",
      closeOnEsc: "Closes when the Escape key is pressed.",
    },
  },
  tooltip: {
    summary: "A short label that appears when the trigger is hovered or focused by keyboard.",
    examples: {
      basic: { title: "Basic" },
      "as-child": { title: "asChild" },
    },
    props: {
      content: "Tooltip panel content.",
      children: "A single trigger element: button, link, span, etc.",
      asChild:
        "Renders the trigger directly without a wrapper (default). Set false to wrap it in a span, e.g. when the trigger component doesn't forward refs/props.",
      placement: "Position of the panel relative to the trigger.",
      openDelay: "Delay before the tooltip appears (ms).",
      closeDelay: "Delay before the tooltip disappears (ms).",
      offset: "Distance of the panel from the trigger (px).",
      disabled: "Disables the tooltip; the trigger stays normal.",
    },
  },
  popover: {
    summary: "A floating panel with interactive content, opened from a trigger element.",
    examples: {
      basic: { title: "Basic" },
      "as-child": { title: "asChild" },
    },
    props: {
      trigger:
        "Trigger content; a string renders an internal button, an element renders as-is inside a thin host.",
      asChild:
        "Makes the trigger itself the trigger element without a wrapper; the trigger's ref and click handler are preserved.",
      children: "Popover panel content.",
      open: "Controlled open state; without it the popover manages its own state.",
      onOpenChange: "Called when the panel opens or closes.",
      defaultOpen: "Initial state for uncontrolled mode.",
      placement: "Position of the panel relative to the trigger.",
      offset: "Distance of the panel from the trigger (px).",
      ariaLabel: "Accessible name of the panel (role=dialog).",
    },
  },
};

/**
 * Kembalikan doc dengan field prosa yang sesuai locale.
 * - id-ID: persis data sumber (tidak diubah).
 * - en-US: overlay EN bila ada; field tanpa overlay tetap memakai sumber
 *   (kemungkinan besar sudah netral/bahasa Inggris, mis. nama prop).
 */
export function getLocalizedDoc(doc: ComponentDoc, locale: Locale): ComponentDoc {
  if (locale === "id-ID") return doc;
  const overlay = en[doc.slug];
  if (!overlay) return doc;
  return {
    ...doc,
    summary: overlay.summary ?? doc.summary,
    examples: doc.examples.map((example) => {
      const text = overlay.examples?.[example.id];
      if (!text) return example;
      return {
        ...example,
        title: text.title ?? example.title,
        description: text.description ?? example.description,
        code: text.code ?? example.code,
      };
    }),
    props: doc.props.map((prop) => ({
      ...prop,
      description: overlay.props?.[prop.name] ?? prop.description,
    })),
    sections: doc.sections?.map((section) => ({
      ...section,
      rows: section.rows.map((row) => ({
        ...row,
        description: overlay.sections?.[section.title]?.[row.name] ?? row.description,
      })),
    })),
    notes: overlay.notes ?? doc.notes,
  };
}

/** Apakah slug punya overlay EN? (dipakai untuk menjaga kelengkapan kamus) */
export function hasEnglishDoc(slug: string): boolean {
  return slug in en;
}
