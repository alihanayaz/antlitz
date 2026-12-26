import { Nav, Separator, Text } from "antlitz";
import { Link, NavLink } from "antlitz/next";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const components = [
  "Accordion",
  "Alert",
  "Avatar",
  "Badge",
  "Breadcrumb",
  "Button",
  "Button Group",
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

const sections = [
  {
    title: "Overview",
    items: [
      { name: "Introduction", href: "/" },
      { name: "Finding a component", href: "/finding-a-component" },
      { name: "Brand", href: "/brand" },
    ],
  },
  {
    title: "Styles",
    items: [
      { name: "Theme", href: "/styles/theme" },
      { name: "Typeset", href: "/styles/typeset" },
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

export function SiteNav() {
  return (
    <>
      <aside className="flex flex-col gap-4 md:hidden">
        <div className="flex items-center justify-between">
          <Home />
          <ThemeToggle />
        </div>
        <MobileMenu>
          <Sections idPrefix="mobile" />
        </MobileMenu>
      </aside>

      <aside className="hidden w-44 shrink-0 md:block">
        <Home />
        <Separator decorative className="my-4" />
        <Sections idPrefix="desktop" />
        <Separator decorative className="my-6" />
        <ThemeToggle />
      </aside>
    </>
  );
}

function Home() {
  return (
    <Link href="/" variant="plain" className="inline-block py-1.5">
      <Logo className="h-4" />
    </Link>
  );
}

function Sections({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="flex flex-col gap-6">
      {sections.map(({ title, items }) => {
        const titleId = `${idPrefix}-${title}-nav`;

        return (
          <div key={title} className="flex flex-col gap-2">
            <Text
              id={titleId}
              size="xs"
              tone="subtle"
              className="font-mono tracking-wide uppercase"
            >
              {title}
            </Text>
            <Nav
              aria-labelledby={titleId}
              orientation="vertical"
              className="[&>ul]:grid [&>ul]:grid-cols-2 [&>ul]:gap-x-6 md:[&>ul]:block"
            >
              {items.map(({ name, href }) => (
                <NavLink key={href} href={href}>
                  {name}
                </NavLink>
              ))}
            </Nav>
          </div>
        );
      })}
    </div>
  );
}
