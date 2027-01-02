export const siteUrl = "https://antlitz.alihanayaz.com";
export const repositoryUrl = "https://github.com/alihanayaz/antlitz";

const components = [
  "Accordion",
  "Alert",
  "Avatar",
  "Badge",
  "Breadcrumb",
  "Button",
  "Button Group",
  "Calendar",
  "Card",
  "Checkbox",
  "Code",
  "Code Block",
  "Combobox",
  "Copy Button",
  "Dialog",
  "Disclosure",
  "Field",
  "Fieldset",
  "Heading",
  "Icon",
  "Image",
  "Input",
  "Kbd",
  "Label",
  "Link",
  "List",
  "Menu",
  "Nav",
  "Pagination",
  "Popover",
  "Progress",
  "Radio",
  "Segmented Control",
  "Select",
  "Separator",
  "Skeleton",
  "Skip Link",
  "Slider",
  "Spinner",
  "Switch",
  "Table",
  "Tabs",
  "Text",
  "Textarea",
  "Toast",
  "Tooltip",
];

export const sections = [
  {
    title: "Overview",
    items: [
      { name: "Introduction", href: "/" },
      { name: "Frameworks", href: "/frameworks" },
      { name: "Finding a component", href: "/finding-a-component" },
      { name: "Your own components", href: "/your-own-components" },
      { name: "Changelog", href: "/changelog" },
      { name: "Brand", href: "/brand" },
    ],
  },
  {
    title: "Styles",
    items: [
      { name: "Theme", href: "/styles/theme" },
      { name: "Dark mode", href: "/styles/dark-mode" },
      { name: "Typeset", href: "/styles/typeset" },
    ],
  },
  {
    title: "Examples",
    items: [
      { name: "Article", href: "/examples/article" },
      { name: "Checkout", href: "/examples/checkout" },
      { name: "Orders", href: "/examples/orders" },
      { name: "Post list", href: "/examples/post-list" },
      { name: "Pricing", href: "/examples/pricing" },
      { name: "Settings", href: "/examples/settings" },
      { name: "Sign in", href: "/examples/sign-in" },
      { name: "Team", href: "/examples/team" },
    ],
  },
  {
    title: "Components",
    items: components.map((name) => ({
      name,
      href: `/components/${name.toLowerCase().replace(" ", "-")}`,
    })),
  },
];

export const pages = sections.flatMap(({ items }) => items);

export function headingId(text: string) {
  return text
    .replace(/ \(.+\)$/, "")
    .toLowerCase()
    .replace(/\W+/g, "-");
}

export function markdownPath(href: string) {
  return href === "/" ? "/index.md" : `${href}.md`;
}
