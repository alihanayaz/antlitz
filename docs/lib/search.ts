import { headingId, pages } from "@/lib/pages";
import { readHeadings, readPage } from "@/lib/sources";

const namesPage = "/finding-a-component";

export type SearchItem = { label: string; href: string };

export async function readSearchItems(): Promise<SearchItem[]> {
  const headings = await readHeadings();

  return [
    ...pages.map(({ name, href }) => ({ label: name, href })),
    ...(await readOtherNames()),
    ...pages.flatMap(({ name, href }) =>
      headings[href].map((heading) => ({
        label: `${name} › ${heading}`,
        href: `${href}#${headingId(heading)}`,
      })),
    ),
  ];
}

async function readOtherNames() {
  const rows = (await readPage(namesPage)).matchAll(/^\| (.+?) +\| (.+) \|$/gm);

  return Array.from(rows).flatMap(([, names, use]) => {
    if (names === "Looking for") return [];
    const [, href = namesPage] = use.match(/\]\((\/[^)]+)\)/) ?? [];
    const page = pages.find((page) => page.href === href.split("#")[0])!;
    return names
      .split(", ")
      .map((name) => ({ label: `${name} → ${page.name}`, href }));
  });
}
