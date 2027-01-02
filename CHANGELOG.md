# Changelog

What changed in every release. A minor release may change the API, and its section then starts with the breaking changes. Changes of look follow under a heading of their own. Versions 0.0.0 to 0.9.0 were unpublished from npm and are not listed.

## 0.28.2 (2027-01-02)

### Fixes

- The package is less than half as large, 253 kB instead of 550 kB, because it no longer has source maps. The script in your app stays the same.
- The docs have a new address, [antlitz.alihanayaz.com](https://antlitz.alihanayaz.com). The links of the package lead there, and the old address redirects.

## 0.28.1 (2027-01-01)

### Fixes

- A Calendar no longer breaks the page when its value is an empty string or isn't a date, as while someone types a year with five digits.
- A Menu or Popover taller than the screen scrolls. Before, a part of it was out of reach.
- A Checkbox keeps its dash when a click leaves it `indeterminate`.
- `DialogProps` has `closedby`. Before, it was a type error with older versions of `@types/react`.

## 0.28.0 (2026-12-30)

### New

- Combobox: `multiple` lets the reader [pick several items](https://antlitz.alihanayaz.com/components/combobox#multiple), such as cities or tags. Each one has a button that removes it, and Backspace removes the last. The value is an array, and a form sends every item.
- The Theme page has a [theme to try](https://antlitz.alihanayaz.com/styles/theme#try-it): pick a hue and the corners, and copy the result.
- The docs show how to [ask for a date in a form](https://antlitz.alihanayaz.com/components/calendar#in-a-form), how to give a [Dialog an address of its own](https://antlitz.alihanayaz.com/components/dialog#with-an-address-of-its-own) in React Router, and [how much script](https://antlitz.alihanayaz.com/#size) the components add. Every component page links to its source.

### Fixes

- A SegmentedControl, a ButtonGroup or a Calendar in a Field takes its name from the `label`. Before, a screen reader didn't connect the two.
- A solid Button in a Nav or a Pagination keeps its colours. Before, its text turned as dark as the button under the pointer or on the current page. Your own classes on a link there win too.
- The `onChange` of a form hears a choice in a Combobox, as it does for a Select, so a filter can send itself. Before, it only heard the typing.
- An Input for a time is as tall as the others. Before, it was a little taller in Chrome.

## 0.27.0 (2026-12-29)

### Breaking changes

- Alert: `title` is a line above the text. Before, it was the browser's tooltip.
- Link, MenuItem and `toast()`: the default `variant` is now named after its look, `underline` on a Link, `plain` on a MenuItem and `outline` on a toast. Before, it was `default`.
- Link no longer has `refValue`. Write the `ref` parameter into the address yourself.
- Field no longer has `controlId`. Put the `id` on the control.
- Spinner no longer takes `as`, `variant` and children, which only made sense on an Icon.
- `antlitz/next`: `LinkProps` and `ImageProps` are the types of its own Link and Image, so a component of yours around them takes `prefetch`, `fill` and an imported image. They replace `NextLinkProps` and `NextImageProps`.

### Changed look

- The `description` of a Fieldset stands under the legend instead of under the controls, so it is read before the choice.

### New

- [Calendar](https://antlitz.alihanayaz.com/components/calendar) component: a month of days to pick a date or a range from. It has limits, disabled days and the language of your choice, and works from the keyboard. In a Popover, it is a date picker.
- Alert: `title` puts a line in bold above the text.
- CodeBlock: `lineNumbers` numbers the lines. `highlightedLines`, `addedLines` and `removedLines` take the numbers of the lines to mark, such as `highlightedLines={[2, 3]}`. An added line has a `+` beside it and a removed line a `-`. Numbers and signs aren't copied with the code.
- A [skill for coding agents](https://antlitz.alihanayaz.com/#coding-agents) makes an agent read the page of a component before it uses one. `pnpm dlx skills add alihanayaz/antlitz` installs it.
- Guides show how to [build your own components](https://antlitz.alihanayaz.com/your-own-components) with antlitz, and how to use it with [React Router, TanStack Start and Astro](https://antlitz.alihanayaz.com/frameworks).
- Two more example pages to copy: [pricing](https://antlitz.alihanayaz.com/examples/pricing) and [checkout](https://antlitz.alihanayaz.com/examples/checkout).
- The docs show a [Dialog as a sheet](https://antlitz.alihanayaz.com/components/dialog#sheet-on-a-phone) on a phone, a [Dialog with an address of its own](https://antlitz.alihanayaz.com/components/dialog#with-an-address-of-its-own) in Next.js and a [Select with a placeholder](https://antlitz.alihanayaz.com/components/select#placeholder).
- The [changelog](https://antlitz.alihanayaz.com/changelog) is a page of the docs, and [Versions](https://antlitz.alihanayaz.com/#versions) says what a new version may change.

### Fixes

- `init` replaces the styles that a new project with Next.js, Vite or React Router comes with. Before, they won over antlitz, and on a dark system the first page of a Next.js app was hard to read. A stylesheet that you have changed keeps its styles, and `init` names the ones that clash.
- A Link with `asChild` and no `href` leaves the address to the link inside it. Before, a link from TanStack Router led to the current page.
- `init` finds the stylesheet of any project that already has Tailwind CSS, such as one with React Router or Astro. Before, it created a second one that nothing loaded.
- A Dialog that is removed while it is open no longer calls `onOpenChange`. Before, a link in a dialog with an address of its own led back to where it was.
- Combobox treats "ı" and "i" as the same letter, so "ığdır" and "igdir" both find "Iğdır".
- In a Field, a disabled option of a Select or a disabled button in an Input no longer dims the Label. Only a disabled control does.

## 0.26.0 (2026-12-27)

### Breaking changes

- `className` on a Select, a Combobox and an Input with `start` or `end` goes to the box around the control, so a width such as `w-40` works in a row and in a ButtonGroup. For the padding of the input itself, write `[&>input]:pe-12` instead of `pe-12`.
- A link or bold text directly in an Alert or a Label is part of the sentence around it. It wraps with the text instead of standing in a column of its own. If your code has the link on a new line, add `{" "}` before it.

### New

- Combobox finds an item by its words in any order, so "king united" finds "United Kingdom".
- Popover: `as="span"` for one inside a paragraph.
- The docs have a search. ⌘K or Ctrl K opens it, and it knows other names too, so "modal" finds Dialog.
- On a wide screen, every page of the docs lists its sections.
- A guide shows how to [add a colour](https://antlitz.alihanayaz.com/styles/theme#adding-a-colour) to the theme.

### Fixes

- A failed submit also finds a field in a closed Disclosure or behind another tab. Field shows that part and moves the focus there. Before, nothing seemed to happen.
- A long word or address wraps instead of pushing the page or a Dialog sideways on a phone. The rule is on `body`, so it applies to your own text too.
- Everything inside a `solid` Card, Alert or Popover is readable. Before, a Heading and a ghost Button were invisible there, and muted text was hard to see.
- A closed Popover or Dialog stays hidden when its `className` has `grid` or `flex`. Before, it lay over the page unseen and took the clicks.
- A Tooltip no longer opens over the Popover or Menu that a click on its control has just opened.
- A Tooltip in a paragraph no longer causes a hydration error.
- Text for screen readers in a Table no longer lets the page scroll sideways on a phone.
- A Badge keeps its height in a row that stretches it, and stays beside the text in the `summary` of a Disclosure.
- Links in a horizontal Nav line up with a Button among them.
- A Label of several lines has more room between them.
- Your own component can take the props of a Button, Card, Badge, Alert or MenuTrigger and pass them on without a type error. TypeScript now allows `tone` beside every `variant`, and it does nothing on those with a text colour of their own.
- A page with a closed Dialog no longer throws in jsdom, where many unit tests run.

## 0.25.0 (2026-12-26)

### Breaking changes

- A Button with `loading` keeps the keyboard focus. It has `aria-disabled` instead of `disabled`, so change any style or test of yours that looks for `disabled`. It still ignores clicks, and the form isn't sent twice.
- A class on a cell of a Table wins over the Table's own, such as `text-end` or `px-6` on a `td`. If you have classes there that did nothing until now, they take effect.
- Fieldset has 12 pixels between its fields, its legend and its message instead of 8. In a horizontal Field, the description sits closer to its label, with 2 pixels instead of 8.
- The headings of Typeset scale with `--typeset-size`. At the default size they look as before.
- On a phone, a wide table in Typeset scrolls on its own instead of moving the whole page, and a narrow one is only as wide as its content.

### New

- Combobox component: a Select with a search, for a long list such as countries. Its behaviour comes from [Base UI](https://base-ui.com), which adds about 50 kB of compressed script. An app without a Combobox doesn't load it.
- `flush` variant for List, Accordion and Table, for one that sits directly on a page. Its text and its lines keep to the edge of the text around it.
- MenuItem: `checked` puts a tick on the chosen item of several. With `role="menuitemcheckbox"`, an item turns on and off on its own.
- MenuItem: `command` and `commandFor` work as on a Button, for example to open a Dialog.
- The docs have example pages to copy: an [article](https://antlitz.alihanayaz.com/examples/article), [orders](https://antlitz.alihanayaz.com/examples/orders), a [post list](https://antlitz.alihanayaz.com/examples/post-list), [settings](https://antlitz.alihanayaz.com/examples/settings), a [sign-in form](https://antlitz.alihanayaz.com/examples/sign-in) and a [team](https://antlitz.alihanayaz.com/examples/team). There are guides for [dark mode](https://antlitz.alihanayaz.com/styles/dark-mode), [errors from a server](https://antlitz.alihanayaz.com/components/field#server-errors) and [React Hook Form](https://antlitz.alihanayaz.com/components/field#react-hook-form).
- Every page of the docs is also plain Markdown for coding agents. [llms.txt](https://antlitz.alihanayaz.com/llms.txt) lists them all.

### Fixes

- A click no longer gets lost when it makes a Field show its error. The message pushed the page down before the click was over.
- A Dialog that is taller than the screen opens at its top. Before, it could open at the buttons at its end.
- Escape closes a Tooltip first and the Dialog around it only when pressed again.
- The mark of a Checkbox and the dot of a Radio stay in the middle when a flex row or column stretches them.
- Checkbox, Radio and Switch line up with the text in a table row or in a sentence.
- The `tfoot` of a Table has a line above it and none below, and its text is heavier.

## 0.24.0 (2026-12-25)

### Breaking changes

- Popover, MenuContent and Tooltip take `side="start"` and `side="end"` instead of `left` and `right`. They follow the writing direction, so in a right-to-left page `start` is on the right.
- Text sizes run from `xs` to `xl`, and the default `base` is now called `md`. `xxl` and `xxxl` are gone: use Heading, or a class such as `text-2xl` or `text-3xl` for text that isn't a heading. `lg` and `xl` have a tighter line height, 1.5 instead of 1.625.
- SegmentedControl and `soft` Tabs are 30, 38 and 46 pixels tall instead of 32, 40 and 48, the same as a Button, an Input or a Select of that size. The text of every size of SegmentedControl and Tabs is now `text-sm`.
- Breadcrumb links take the full text colour on hover, and a row of them is 26 pixels tall instead of 20, as in Nav.

### New

- List component: rows of related items with a line between them, such as posts, settings or search results. A Link as a child fills its row.
- Accordion component: several Disclosures joined into one box. Give them the same `name`, and opening one closes the others.
- ButtonGroup component: related buttons joined into one, also for a split button with a Menu.
- `--radius` token: it rounds the corners of every component and of Typeset at once. Corners stay square by default, and Radio and Switch stay round. If your app already sets `--radius`, for example for shadcn/ui, the components now follow it.

### Fixes

- Nav and Pagination keep the keyboard focus on a link when another one appears before it, such as "Previous" on the second page.
- Tooltip opens when you give it a `ref`. Before, it stayed closed.
- SegmentedControl and Tabs stay on one line beside a field, instead of being squeezed onto two. On a phone, Tabs still wrap.

## 0.23.0 (2026-12-24)

### Breaking changes

- Field and Fieldset write the browser's reason under a field that fails validation, such as "Fill out this field", in place of the bubble that the browser shows. It appears after the field has been edited or the form submitted, and a failed submit moves focus to the first field that needs a change. `error` replaces the reason, and `noValidate` on the form leaves it out.
- Slider fills its track up to the thumb. If you painted the track yourself, remove your gradient. Both parts take the text colour, so a `text-*` class recolours them together. Safari before 26 and Chrome before 116 keep the plain track, and so do both in right-to-left pages.
- Radios with `required` no longer each get a mark. Put `required` on their Fieldset too, which marks the legend once.
- `open` on Dialog opens it as a modal. Before, it set the HTML attribute, which shows the dialog without its backdrop and leaves the page behind it active.

### New

- CopyButton component: a button that puts text on the clipboard and says whether that worked. `useCopy` is the script behind it, for a button of your own.
- `antlitz/next` has NavLink: a Link that sets `aria-current` when it points to the current page or to the section around it.
- Dialog: `open` and `onOpenChange` props tie it to your own state, for when something other than a button opens or closes it.
- Image, Avatar and Checkbox render on the server. On a page without other client components, each adds less than 1 kB of script instead of 16 kB. With webpack, as in Next.js 15, that takes [one setting](https://antlitz.alihanayaz.com/frameworks#next-js).

### Fixes

- Slider is as tall as its thumb in every browser. In Chrome and Safari it was only as tall as its track, so the focus ring cut through the thumb.
- When an open Dialog is removed from the page, focus goes back to where it was instead of getting lost.
- `Image` and `Link` from `antlitz/next` still go through `next/image` and `next/link` when `optimizePackageImports` names the package. In webpack builds they turned into the plain ones.

## 0.22.0 (2026-12-24)

### New

- antlitz has a logo: its name, with two eyes in the first letter. The files and the rules for using them are on the [brand page](https://antlitz.alihanayaz.com/brand), and the docs site has a new look to match.
- `antlitz init` opens with the logo and names what it found in the project: the framework, Tailwind CSS and the package manager. Without a terminal, in CI for example, the output stays plain text.

## 0.21.0 (2026-12-24)

### Breaking changes

- Dark tokens and the `dark` variant apply on screen only, so a page in dark mode prints in light colours. A `dark:` utility of your own no longer applies when printing.
- Breadcrumb keeps a long current crumb on the same line and shortens it with an ellipsis, instead of wrapping it onto a second line. Ancestor crumbs still wrap when they don't fit.
- Input, Textarea, Select, Checkbox, Radio and Switch take the danger look when the browser's own validation fails (`required`, `type="email"`, `pattern`, `min`, `max`), through `:user-invalid`, not only with `aria-invalid`. It shows only after the field has been edited or the form submitted.
- Tabs that don't fit on one line continue on the next, instead of making the page scroll sideways. If you let the list scroll with `overflow-x-auto`, add `flex-nowrap` to keep it on one line.
- Button stays filled while `aria-pressed` is `true`, for an option that turns on and off, such as Bold in an editor. If you style that state yourself, remove your styles or set both the background and the text colour.

### New

- SegmentedControl component: one choice from a few, shown as a row of buttons, built on native radios with no JavaScript.
- SkipLink component: a link to the main content that stays hidden until it takes keyboard focus.
- Nav component: links to the other pages of a site, in a row or a column, with the current page marked.
- Input: `start` and `end` props place an icon, a unit or a button inside the field.
- `theme.css` stops the page scrolling behind an open modal dialog. If you added `html:has(dialog:modal) { overflow: hidden }` yourself, you can remove it.
- Dialog and Popover fade in and out, and so do Menu and Tooltip. The fade is off when the reader asks for reduced motion.
- Dialog: `side` prop (`start`, `end`, `top`, `bottom`) turns it into a panel along one edge that slides in from it.
- Disclosure grows open and shrinks closed, in browsers that can animate `::details-content` to its natural height. Its chevron flips without animation when the reader asks for reduced motion.
- Breadcrumb can shrink inside a flex row, so it fits beside an action without a width of its own.
- `theme.css` follows `prefers-contrast: more`: muted and subtle text, `--border` and `--input` gain contrast in both modes.
- Typeset print styles: headings stay with the text that follows, code blocks, quotes, figures and table rows are not split across pages, and code wraps instead of being cut off. CodeBlock wraps its code when printed too.

### Fixes

- Dialog works in browsers without invoker commands or `closedby`, such as Safari before 26.2. There, a small script opens it from its button, closes it and handles clicks on the backdrop; other browsers don't use it.
- Menu opens on click in the same browsers.
- Checkbox, Switch, Progress, Slider, Separator, Skeleton, the selected tab and the current page in Pagination stay visible in forced colors modes such as Windows contrast themes. Icons take the reader's text colour there.
- A page in dark mode no longer prints light text that disappears on white paper.
- Link keeps its external arrow on the same line as the last word.
- Input with `type="color"` is as tall as the other fields and shows the chosen colour, instead of collapsing to a thin line.
- Select keeps its arrow inside when `className` makes it narrower.
- Chrome on a Mac no longer shows code in Courier when Geist Mono isn't loaded: `--font-mono` falls back to Menlo there, and to Consolas on Windows.
- `antlitz/next` Image keeps an explicit `loading` or `fetchPriority` on an external image with `priority` or `preload`.

## 0.20.0 (2026-12-08)

### New

- Tooltip component. `type="label"` makes the tooltip the name of an icon-only trigger instead of its description.
- Tabs component, following the WAI-ARIA tabs pattern.
- Menu component, following the WAI-ARIA menu button pattern.
- Toast component: `toast()` shows a message from anywhere on the client, and `Toaster` renders the stack.
- Link: `newTabLabel` prop changes the "(opens in new tab)" text read to screen readers.

### Fixes

- Link says "(opens in new tab)" only when it opens one, not when `target` is set to something other than `_blank`.
- `antlitz/next` Image with `priority` or `preload` loads eagerly, instead of throwing in development and lazy-loading in production.
- Image drops its placeholder background when the image loaded before hydration.
- CodeBlock can be scrolled with the keyboard.
- The Disclosure focus ring is no longer clipped.
- Pagination hover is visible, and the current page is marked with a border.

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
