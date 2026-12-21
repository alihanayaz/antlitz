import { Separator, Text } from "antlitz";
import { Link } from "antlitz/next";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";

const sections = [
  {
    title: "Overview",
    items: [{ name: "Introduction", href: "/" }],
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
      { name: "Alert", href: "/components/alert" },
      { name: "Avatar", href: "/components/avatar" },
      { name: "Badge", href: "/components/badge" },
      { name: "Breadcrumb", href: "/components/breadcrumb" },
      { name: "Button", href: "/components/button" },
      { name: "Card", href: "/components/card" },
      { name: "Checkbox", href: "/components/checkbox" },
      { name: "Code", href: "/components/code" },
      { name: "Code Block", href: "/components/code-block" },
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
      { name: "Menu", href: "/components/menu" },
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
      <div className="flex flex-col gap-4 md:hidden">
        <div className="flex items-center justify-between">
          <Home />
          <ThemeToggle />
        </div>
        <MobileMenu>
          <nav aria-label="Documentation">
            <Sections idPrefix="mobile" />
          </nav>
        </MobileMenu>
      </div>

      <nav aria-label="Documentation" className="hidden w-44 shrink-0 md:block">
        <Home />
        <Separator decorative className="my-4" />
        <Sections idPrefix="desktop" />
        <Separator decorative className="my-6" />
        <ThemeToggle />
      </nav>
    </>
  );
}

function Home() {
  return (
    <Link
      href="/"
      variant="plain"
      className="inline-block text-lg font-semibold tracking-tight lg:text-xl"
    >
      antlitz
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
            <ul
              aria-labelledby={titleId}
              className="grid grid-cols-2 gap-x-6 gap-y-1.5 md:flex md:flex-col"
            >
              {section.items.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.name}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
