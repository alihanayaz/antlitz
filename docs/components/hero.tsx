import { Button, CopyButton, Nav, Text } from "antlitz";
import { Link } from "antlitz/next";
import { Eyes } from "@/components/eyes";
import { Frame } from "@/components/frame";
import { ThemeToggle } from "@/components/theme-toggle";
import { repositoryUrl } from "@/lib/pages";

const links = [
  { name: "Install", href: "#installation" },
  { name: "Components", href: "/components/accordion" },
  { name: "Theme", href: "/styles/theme" },
  { name: "Typeset", href: "/styles/typeset" },
  { name: "GitHub", href: repositoryUrl },
];

const command = "pnpm dlx antlitz init";

export function Hero() {
  return (
    <header>
      <Frame
        top={
          <>
            <span className="pl-bar text-2xl font-semibold tracking-tight">
              antlitz
            </span>
            <Nav aria-label="Main" className="hidden md:block">
              {links.map(({ name, href }) => (
                <Link key={href} href={href} variant="plain">
                  {name}
                </Link>
              ))}
            </Nav>
            <ThemeToggle
              variant="plain"
              tone="muted"
              className="hidden px-0 font-normal md:flex"
            />
            <Eyes />
          </>
        }
        title={
          <>
            The face
            <br />
            in{" "}
            <span className="-mr-[0.025em] text-foreground-subtle">inter</span>
            face.
          </>
        }
      >
        <div className="flex max-w-sm flex-col gap-6">
          <Text tone="muted">
            A minimal neo-grotesque design system with atomic components and
            design tokens. Built for React and Tailwind CSS.
          </Text>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/components/accordion" variant="plain">
                Components
              </Link>
            </Button>
            <div className="flex">
              <code className="border border-e-0 border-border bg-muted-subtle px-3 py-2 font-mono text-sm">
                {command}
              </code>
              <CopyButton text={command} size="icon" />
            </div>
          </div>
        </div>
      </Frame>
    </header>
  );
}
