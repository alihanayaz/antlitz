import { Nav, Separator, Text } from "antlitz";
import { Link, NavLink } from "antlitz/next";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { SearchButton } from "@/components/search";
import { ThemeToggle } from "@/components/theme-toggle";
import { sections } from "@/lib/pages";

export function SiteNav() {
  return (
    <>
      <aside className="flex flex-col gap-4 md:hidden">
        <div className="flex items-center justify-between">
          <Home />
          <div className="flex gap-2">
            <SearchButton />
            <ThemeToggle />
          </div>
        </div>
        <MobileMenu>
          <Sections idPrefix="mobile" />
        </MobileMenu>
      </aside>

      <aside className="hidden w-44 shrink-0 md:block">
        <Home />
        <SearchButton className="mt-4 w-full" />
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
