import { Button, Nav, Text } from "antlitz";
import { Link } from "antlitz/next";
import { CopyButton } from "@/components/copy-button";
import { Eyes } from "@/components/eyes";
import { Frame } from "@/components/frame";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { name: "Install", href: "#installation" },
  { name: "Components", href: "/components/alert" },
  { name: "Theme", href: "/styles/theme" },
  { name: "Typeset", href: "/styles/typeset" },
  { name: "GitHub", href: "https://github.com/alihanayaz/antlitz" },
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
            <span className="text-foreground-subtle -mr-[0.025em]">inter</span>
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
              <Link href="/components/alert" variant="plain">
                Components
              </Link>
            </Button>
            <div className="border-border bg-muted-subtle flex items-center gap-4 border px-3 py-2 text-sm">
              <code className="font-mono">{command}</code>
              <CopyButton text={command} />
            </div>
          </div>
        </div>
      </Frame>
    </header>
  );
}
