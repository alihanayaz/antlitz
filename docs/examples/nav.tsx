import { Icon, Link, Nav, Text } from "antlitz";

export function Basic() {
  return (
    <Nav aria-label="Main">
      <Link href="/projects" variant="plain" aria-current="page">
        Projects
      </Link>
      <Link href="/reports" variant="plain">
        Reports
      </Link>
      <Link href="/team" variant="plain">
        Team
      </Link>
    </Nav>
  );
}

export function Vertical() {
  return (
    <Nav aria-label="Workspace" orientation="vertical">
      <Link href="/projects" variant="plain" aria-current="page">
        <Icon size={16}>
          <path d="M3 6h6l2 3h10v11H3Z" />
        </Icon>
        Projects
      </Link>
      <Link href="/reports" variant="plain">
        <Icon size={16}>
          <path d="M5 20v-7M12 20V4M19 20V9" />
        </Icon>
        Reports
      </Link>
      <Link href="/team" variant="plain">
        <Icon size={16}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
        </Icon>
        Team
      </Link>
    </Nav>
  );
}

export function Groups() {
  return (
    <>
      <div>
        <Text id="guides" size="xs" tone="subtle">
          Guides
        </Text>
        <Nav aria-labelledby="guides" orientation="vertical" className="mt-2">
          <Link href="/installation" variant="plain" aria-current="page">
            Installation
          </Link>
          <Link href="/theming" variant="plain">
            Theming
          </Link>
        </Nav>
      </div>
      <div>
        <Text id="reference" size="xs" tone="subtle">
          Reference
        </Text>
        <Nav
          aria-labelledby="reference"
          orientation="vertical"
          className="mt-2"
        >
          <Link href="/tokens" variant="plain">
            Tokens
          </Link>
          <Link href="/changelog" variant="plain">
            Changelog
          </Link>
        </Nav>
      </div>
    </>
  );
}
