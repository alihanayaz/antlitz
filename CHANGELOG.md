# Changelog

Each release has a section here, written before the release commit. The release workflow publishes the section for the tagged version as the GitHub release notes. Versions 0.0.0 to 0.9.0 were unpublished from npm and are not listed.

## 0.19.0 (2026-12-03)

### Breaking changes

- Outline Input, Select and Textarea, and unchecked Checkbox and Radio, now draw their edge with the new `--input` token instead of `--border`. Controls look darker against the background. If you overrode `--border` to restyle form controls, override `--input` too.
- In dark mode, solid danger (Button `danger`, Progress `danger`, invalid Switch and Checkbox) is now a light red surface with dark text, like `primary`.

### New

- `--input` token for form control edges. It keeps at least 3:1 against the background in both modes.
- Text selection uses `--primary` and `--primary-foreground`.

### Fixes

- Each mode sets `color-scheme`, so native controls (Select options, scrollbars, date pickers, autofill) follow dark mode.
- Light-mode `--foreground-subtle` is lighter, so muted and subtle text stay distinct. It still meets 4.5:1 on every surface.
- Hover on interactive Card, outline Button and outline Badge links is now visible (`bg-muted` instead of `bg-muted-subtle`).

## 0.18.0 (2026-12-02)

### Breaking changes

- Node.js 22 or later is required.
- Button: the `xs`, `sm`, `lg` and `icon` sizes now match field heights.
- Code: the `soft` and `plain` variants are 2px taller, matching Badge and Kbd.
- Checkbox renders two separate icons. Custom CSS that targets its inner `svg` may need updating.
- Progress: `aria-invalid` no longer turns the bar red. Use `variant="danger"`.
- Fieldset no longer sets `aria-invalid` on itself when given an `error`. The error is still linked through `aria-describedby`.

### New

- Kbd, Avatar, Popover and Dialog components.
- Button supports invoker commands (`command`, `commandFor`).
- `--overlay` token.
- `antlitz/next` Image: static imports and the `optimize` prop.
- Switch: `radius` prop.
- Progress: `variant` prop.
- `antlitz init` sets up Tailwind CSS in Vite projects.

### Fixes

- Image no longer passes Next-only props to plain images.
- Form controls mirror correctly in right-to-left pages.
- The external link arrow is no longer read aloud by screen readers.
- The Checkbox mark stays in sync with its state.

## 0.17.0 (2026-11-28)

### Breaking changes

- Tailwind CSS 4.1 or later is required.

### New

- Code and CodeBlock components.

### Fixes

- Link routes every same-origin URL through its `as` component, not only paths that start with `/`. Hash-only links stay plain anchors.
- Field keeps the control's own `id` instead of replacing it.
- Alert accepts `tone` with the default variant.
- Progress renders an empty bar for an invalid `value` or `max`.
- Pagination skips empty children.
- The Button spinner is hidden from assistive technology while `aria-busy` reports the loading state.
- `antlitz init` detects every form of the Tailwind import and keeps Windows line endings.

## 0.16.0 (2026-08-26)

### New

- Disclosure, Progress, Breadcrumb, Table, Slider and Pagination components.

## 0.15.0 (2026-08-25)

### New

- Fieldset component.
- `antlitz/typeset.css`: the `.typeset` class styles long-form HTML such as markdown or CMS output.
- Label: `asChild` prop.

### Fixes

- Text keeps its relaxed line height when given a `className`.
- Field and Fieldset render without a client boundary.

## 0.14.0 (2026-08-10)

### Breaking changes

- The package root exports only `cn` from the helpers. The URL helpers are no longer public.

### New

- Input, Textarea, Label, Checkbox, Radio, Select, Switch and Field components.
- Text: `danger` tone, with the `--foreground-danger` token.

### Fixes

- Alert, Badge and Button keep the same size across variants with and without a border.

## 0.13.0 (2026-08-08)

### Breaking changes

- Solid and outline Button and Badge hovers use the new `--primary-hover` and `--muted-subtle` tokens instead of opacity and `--muted`.

### New

- Card component.
- `--primary-hover` and `--muted-subtle` tokens.

## 0.12.0 (2026-08-07)

### Breaking changes

- Theme colors now follow Tailwind CSS v4's default palette steps, so most tokens change slightly.

### New

- Alert component.

## 0.11.0 (2026-08-02)

### New

- Separator component.

## 0.10.0 (2026-08-01)

### New

- First release still on npm, with Button, Badge, Heading, Text, Link, Image, Icon, Skeleton and Spinner, the `antlitz/next` entry point, the theme stylesheet and the `antlitz init` command.
