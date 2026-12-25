import { Table, Text } from "antlitz";
import generated from "@/generated/props.json";

type Prop = {
  name: string;
  type: string;
  required: boolean;
  default?: string;
};

const components: Record<string, Prop[]> = generated;

export function PropsTable({ component }: { component: string }) {
  const props = components[component];

  if (!props) {
    throw new Error(`No generated props for ${component}. Run \`pnpm props\`.`);
  }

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
