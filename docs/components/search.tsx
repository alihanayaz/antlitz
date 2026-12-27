"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Button, Combobox, Dialog, Icon, Kbd, type ButtonProps } from "antlitz";
import type { SearchItem } from "@/lib/search";

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function SearchButton(props: ButtonProps) {
  const shortcut = useSyncExternalStore(subscribe, isApple, () => true)
    ? "⌘K"
    : "Ctrl K";

  return (
    <Button
      variant="outline"
      size="sm"
      command="show-modal"
      commandFor="search"
      {...props}
    >
      <Icon size={16}>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-5-5" />
      </Icon>
      Search
      <Kbd
        aria-hidden="true"
        size="sm"
        tone="subtle"
        className="ms-auto hidden md:block"
      >
        {shortcut}
      </Kbd>
    </Button>
  );
}

export function Search() {
  const router = useRouter();
  const [items, setItems] = useState<SearchItem[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      dialogRef.current?.showModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  async function load() {
    const response = await fetch("/search.json");
    setItems(await response.json());
  }

  return (
    <Dialog
      ref={dialogRef}
      id="search"
      aria-label="Search"
      closedby="any"
      className="mt-4 p-4 sm:mt-24"
      onOpenChange={(open) => {
        if (open && items.length === 0) void load();
      }}
    >
      <Combobox
        aria-label="Search the docs"
        placeholder="Search the docs"
        items={items.map(({ label }) => label)}
        value={null}
        emptyLabel={items.length === 0 ? "Loading…" : "No results"}
        onValueChange={(label) => {
          const item = items.find((item) => item.label === label);
          if (!item) return;
          dialogRef.current?.close();
          router.push(item.href);
        }}
      />
    </Dialog>
  );
}
