# ![antlitz](docs/public/logo-tile.svg)

A minimal neo-grotesque design system with atomic components and design tokens.
Built for React and Tailwind CSS.

**Not 1.0 yet.** A minor release may still change the API.
[Versions](https://antlitz.alihanayaz.com/#versions) says what to expect.

## Why antlitz

- **A look of its own.** Square corners, black and white, and type instead of
  decoration. The colours and the corners are yours to [change](https://antlitz.alihanayaz.com/styles/theme).
- **One look for interface and text.** An article from markdown or a CMS matches
  the components, through [Typeset](https://antlitz.alihanayaz.com/styles/typeset).
- **Light on script.** Most components are native HTML elements. Button, Input,
  Field and Dialog together add [16 kB](https://antlitz.alihanayaz.com/#size), compressed.
- **A package to update.** A fix comes with the next version, and your project
  holds no code of the components.

## Requirements

React 19 and Tailwind CSS 4.1 or later. Next.js 15 or 16 is optional. The `init`
command needs Node.js 22 or later.

## Installation

```sh
pnpm dlx antlitz init
```

`init` installs the package and adds Tailwind CSS v4 and the theme to a project
with Next.js or Vite, such as React Router or TanStack Start. In an Astro project,
run `astro add react tailwind` first.

To do it by hand, clear the stylesheet of a new project, then add the package and
the two imports.

```sh
pnpm add antlitz
```

```css
@import "tailwindcss";
@import "antlitz/theme.css";
```

## Usage

```tsx
import { Button } from "antlitz";

export function Save() {
  return <Button>Save</Button>;
}
```

In a Next.js app, import from `antlitz/next`. It has the same components and
renders `Link` and `Image` through `next/link` and `next/image`.
[Frameworks](https://antlitz.alihanayaz.com/frameworks) shows the links of
React Router, TanStack Start and Astro.

For long texts from markdown or a CMS, import the Typeset stylesheet and put the
content in an element with the `typeset` class.

```css
@import "antlitz/typeset.css";
```

## Documentation

[antlitz.alihanayaz.com](https://antlitz.alihanayaz.com) has a page for every
component, with live examples and its full API. The source is in
[`docs/`](./docs). The [changelog](https://antlitz.alihanayaz.com/changelog)
lists what changed in every release.

[llms.txt](https://antlitz.alihanayaz.com/llms.txt) lists the same pages as
Markdown for coding agents. The antlitz skill makes an agent read them before it
uses a component.

```sh
pnpm dlx skills add alihanayaz/antlitz
```

## Unpublished versions

`0.0.0`–`0.9.0` were unpublished from npm and cannot be restored. Upgrade to
`0.10.0` or later.

## License

[MIT](./LICENSE)
