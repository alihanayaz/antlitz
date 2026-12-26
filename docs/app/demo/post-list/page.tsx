import {
  Badge,
  Breadcrumb,
  Heading,
  Icon,
  Link,
  List,
  Nav,
  Pagination,
  Text,
} from "antlitz";

const posts = [
  {
    title: "Type scales that survive contact with a CMS",
    description: "Six sizes are enough, if the editor can't add a seventh.",
    kind: "Essay",
    date: "12 March 2026",
  },
  {
    title: "Grids before pixels",
    description: "What a printed page still teaches a browser.",
    kind: "Essay",
    date: "3 February 2026",
  },
  {
    title: "A letter with two eyes",
    description: "How a lowercase a turned into the face of a logo.",
    kind: "Notes",
    date: "20 January 2026",
  },
  {
    title: "Setting text without a designer",
    description: "Five decisions that make a long article easy to read.",
    kind: "Guide",
    date: "8 January 2026",
  },
];

export default function PostList() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-12 px-4 py-6 sm:py-10">
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <Link href="#" variant="plain" className="font-semibold">
          Ada Lovelace
        </Link>
        <Nav aria-label="Main">
          <Link href="#" variant="plain" aria-current="true">
            Writing
          </Link>
          <Link href="#" variant="plain">
            Projects
          </Link>
          <Link href="#" variant="plain">
            About
          </Link>
        </Nav>
      </header>

      <main id="main" className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Breadcrumb>
            <Link href="#" variant="plain">
              Writing
            </Link>
            Typography
          </Breadcrumb>
          <Heading as="h1" size="lg">
            Typography
          </Heading>
          <Text tone="muted">Letters, and the space around them.</Text>
        </div>

        <List variant="flush" size="lg">
          {posts.map(({ title, description, kind, date }) => (
            <Link
              key={title}
              href="#"
              variant="plain"
              className="flex flex-col gap-2"
            >
              <Heading as="h2" size="xs">
                {title}
              </Heading>
              <Text tone="muted">{description}</Text>
              <div className="flex items-center gap-3">
                <Badge variant="outline">{kind}</Badge>
                <Text as="span" size="sm" tone="subtle">
                  {date}
                </Text>
              </div>
            </Link>
          ))}
        </List>

        <Pagination>
          <Link href="?page=1" variant="plain" aria-current="page">
            1
          </Link>
          <Link href="?page=2" variant="plain">
            2
          </Link>
          <Link href="?page=3" variant="plain">
            3
          </Link>
          <Link href="?page=2" variant="plain" aria-label="Next page">
            <Icon size={16}>
              <path d="m9 18 6-6-6-6" />
            </Icon>
          </Link>
        </Pagination>
      </main>
    </div>
  );
}
