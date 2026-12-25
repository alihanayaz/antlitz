import { Nav, Separator, Text } from "antlitz";
import { Link, NavLink } from "antlitz/next";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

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
    items: [
      { name: "Accordion", href: "/components/accordion" },
      { name: "Alert", href: "/components/alert" },
      { name: "Avatar", href: "/components/avatar" },
      { name: "Badge", href: "/components/badge" },
      { name: "Breadcrumb", href: "/components/breadcrumb" },
      { name: "Button", href: "/components/button" },
      { name: "Button Group", href: "/components/button-group" },
      { name: "Card", href: "/components/card" },
      { name: "Checkbox", href: "/components/checkbox" },
      { name: "Code", href: "/components/code" },
      { name: "Code Block", href: "/components/code-block" },
      { name: "Copy Button", href: "/components/copy-button" },
      { name: "Dialog", href: "/components/dialog" },
      { name: "Disclosure", href: "/components/disclosure" },
      { name: "Field", href: "/components/field" },
      { name: "Fieldset", href: "/components/fieldset" },
      { name: "Heading", href: "/components/heading" },
      { name: "Icon", href: "/components/icon" },
      { name: "Image", href: "/components/image" },
      { name: "Input", href: "/components/input" },
      { name: "Kbd", href: "/components/kbd" },
      { name: "Label", href: "/components/label" },
      { name: "Link", href: "/components/link" },
      { name: "List", href: "/components/list" },
      { name: "Menu", href: "/components/menu" },
      { name: "Nav", href: "/components/nav" },
      { name: "Pagination", href: "/components/pagination" },
      { name: "Popover", href: "/components/popover" },
      { name: "Progress", href: "/components/progress" },
      { name: "Radio", href: "/components/radio" },
      {
        name: "Segmented Control",
        href: "/components/segmented-control",
      },
      { name: "Select", href: "/components/select" },
      { name: "Separator", href: "/components/separator" },
      { name: "Skeleton", href: "/components/skeleton" },
      { name: "Skip Link", href: "/components/skip-link" },
      { name: "Slider", href: "/components/slider" },
      { name: "Spinner", href: "/components/spinner" },
      { name: "Switch", href: "/components/switch" },
      { name: "Table", href: "/components/table" },
      { name: "Tabs", href: "/components/tabs" },
      { name: "Text", href: "/components/text" },
      { name: "Textarea", href: "/components/textarea" },
      { name: "Toast", href: "/components/toast" },
      { name: "Tooltip", href: "/components/tooltip" },
    ],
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
      {sections.map((section) => {
        const titleId = `${idPrefix}-${section.title}-nav`;

        return (
          <div key={section.title} className="flex flex-col gap-2">
            <Text
              id={titleId}
              size="xs"
              tone="subtle"
              className="font-mono tracking-wide uppercase"
            >
              {section.title}
            </Text>
            <Nav
              aria-labelledby={titleId}
              orientation="vertical"
              className="[&>ul]:grid [&>ul]:grid-cols-2 [&>ul]:gap-x-6 md:[&>ul]:block"
            >
              {section.items.map(({ name, href }) => (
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
