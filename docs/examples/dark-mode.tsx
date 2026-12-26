"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Button,
  Card,
  Icon,
  Image,
  Link,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Text,
} from "antlitz";

export function Toggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Switch theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Icon className="dark:hidden">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </Icon>
      <Icon className="hidden dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" />
      </Icon>
    </Button>
  );
}

export function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  const [chosen, setChosen] = useState<string>();

  return (
    <Menu>
      <MenuTrigger variant="outline">Theme</MenuTrigger>
      <MenuContent onBeforeToggle={() => setChosen(theme)}>
        <MenuItem
          checked={chosen === "light"}
          onClick={() => setTheme("light")}
        >
          Light
        </MenuItem>
        <MenuItem checked={chosen === "dark"} onClick={() => setTheme("dark")}>
          Dark
        </MenuItem>
        <MenuItem
          checked={chosen === "system"}
          onClick={() => setTheme("system")}
        >
          System
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Logos() {
  return (
    <>
      <Image
        src="/logo.svg"
        alt="antlitz"
        width={120}
        height={32}
        className="dark:hidden"
      />
      <Image
        src="/logo-dark.svg"
        alt="antlitz"
        width={120}
        height={32}
        className="hidden dark:block"
      />
    </>
  );
}

export function DarkPart() {
  return (
    <Card className="dark w-full max-w-sm gap-2 bg-background text-foreground">
      <Text weight="medium">New: example pages</Text>
      <Text size="sm" tone="muted">
        Whole pages to copy. <Link href="/examples/article">See the first</Link>
      </Text>
    </Card>
  );
}
