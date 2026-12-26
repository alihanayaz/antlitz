import { Table, Text } from "antlitz";
import { propsOf } from "@/lib/sources";

export function PropsTable({ component }: { component: string }) {
  const props = propsOf(component);

  if (props.length === 0) {
    return (
      <Text size="sm" tone="subtle">
        <code>{component}</code> has no props of its own.
      </Text>
    );
  }

  return (
    <Table className="my-6 [&_td]:align-top [&_td]:font-mono">
      <caption>{component}</caption>
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Default</th>
        </tr>
      </thead>
      <tbody>
        {props.map((prop) => (
          <tr key={prop.name}>
            <td>
              {prop.name}
              {prop.required && (
                <span aria-hidden="true" className="text-foreground-danger">
                  *
                </span>
              )}
            </td>
            <td className="text-foreground-muted">{prop.type}</td>
            <td className="text-foreground-subtle">{prop.default ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
