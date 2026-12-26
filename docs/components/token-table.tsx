import { Table } from "antlitz";
import { readTokens } from "@/lib/sources";

export async function TokenTable() {
  const tokens = await readTokens();

  return (
    <Table className="my-6 [&_td]:font-mono">
      <thead>
        <tr>
          <th>Token</th>
          <th>Light</th>
          <th>Dark</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map(({ name, light, dark }) => (
          <tr key={name}>
            <td>{name}</td>
            <Swatch value={light} />
            <Swatch value={dark} />
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

function Swatch({ value }: { value: string }) {
  return (
    <td>
      <span className="flex items-center gap-2">
        <span
          className="size-4 shrink-0 border border-border"
          style={{ background: value }}
        />
        <span className="whitespace-nowrap text-foreground-subtle">
          {value}
        </span>
      </span>
    </td>
  );
}
