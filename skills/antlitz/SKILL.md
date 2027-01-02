---
name: antlitz
description: Builds user interfaces with antlitz, a design system for React 19 and Tailwind CSS 4. Use it in a project that has antlitz in its package.json or imports from "antlitz" or "antlitz/next", when you add, style, fix or update a component, a form or a page, and when the user asks to install antlitz.
---

# antlitz

antlitz is a package. Import its components and never copy or edit their source.

## Read the page first

Don't write a component from memory. The names and props differ from shadcn/ui, and a minor version may change them.

1. Open https://antlitz.alihanayaz.com/llms.txt. It lists every page with a line about it.
2. Read the page of each component that you use, such as https://antlitz.alihanayaz.com/components/dialog.md. It has all the props and the code of the examples.
3. When a name has no page, such as Drawer or Date picker, https://antlitz.alihanayaz.com/finding-a-component.md says what to use instead.

For a whole page, start from an example in the list, such as the settings or the sign-in form.

The pages describe the latest version. In a project with an older one, trust the types in `node_modules/antlitz/dist`.

## Setup

- `pnpm dlx antlitz init` installs the package and adds Tailwind CSS and the theme. Use the package manager of the project.
- In Next.js, import from `antlitz/next`. In React Router, TanStack Start or Astro, read https://antlitz.alihanayaz.com/frameworks.md for the links.

## Rules

- Start with the defaults. Then use a prop such as `variant` or `size`, and `className` only for the layout around a component, such as its width.
- Use the colours of the theme: `bg-muted`, `text-foreground-muted`, `border-border`. They follow dark mode, so they need no `dark:`.
- To change a look in the whole app, set a token (https://antlitz.alihanayaz.com/styles/theme.md) or wrap the component (https://antlitz.alihanayaz.com/your-own-components.md).
- Controls are native elements with native events. Checkbox, Radio, Switch, Select, Input and Slider take `onChange`, `defaultValue` or `defaultChecked`, and send their value with the form.
- Put every control in a Field, and a group of radios or checkboxes in a Fieldset.
- Choose the `as` of a Heading by its place on the page, without skipping a level, and the `size` by its look.
- Give a button with only an icon an `aria-label`.
- antlitz has no icon set. Pass one from the library of the project: `<Icon as={Camera} size={16} />`.

## Often wrong

| Not this                                  | But this                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------ |
| `DialogTrigger`                           | `<Button command="show-modal" commandFor="rename">` and `<Dialog id="rename">` |
| `DialogTitle`, `DialogFooter`             | The props `title`, `description` and `actions` of Dialog                       |
| `AlertTitle`                              | The prop `title` of Alert, with the text directly in the Alert                 |
| `CardHeader`, `CardTitle`, `CardContent`  | A Card is one box. Put a Heading and a Text in it                              |
| `TooltipTrigger`, `TooltipContent`        | `<Tooltip content="Archive">` around the button                                |
| `SelectTrigger`, `SelectItem`             | `<Select>` with native `option` elements                                       |
| `RadioGroup`                              | Radios with the same `name` in a Fieldset with a `legend`                      |
| `FieldLabel`, `FieldError`                | The props `label`, `description` and `error` of Field                          |
| `onCheckedChange`                         | `onChange` and `event.currentTarget.checked`                                   |
| `variant="secondary"`, `"destructive"`    | `variant="soft"`, `"danger"`                                                   |
| `text-muted-foreground`, `bg-destructive` | `text-foreground-muted`, `bg-danger`                                           |
| `side="left"`, `side="right"`             | `side="start"`, `side="end"`                                                   |
| `<Heading level={3}>`                     | `<Heading as="h3" size="sm">`                                                  |
| `<Avatar name="Ada Lovelace" />`          | `<Avatar alt="Ada Lovelace">AL</Avatar>`                                       |
| `<Combobox options={cities} />`           | `<Combobox items={cities} />`                                                  |
| `<Calendar mode="range" selected={…}>`    | `<Calendar range value={…}>`, with dates such as `"2027-01-14"`                |

## Before you finish

Run the type check of the project. It finds most wrong names and props.

## Updating

Read https://antlitz.alihanayaz.com/changelog.md from the new version down to the one in the project. Look for the breaking changes first, and change the code that they name.
