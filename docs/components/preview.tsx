import type { ComponentType } from "react";
import { CodeBlock, CopyButton, cn } from "antlitz";
import { readDemo } from "@/lib/sources";

const layouts = {
  row: "flex flex-wrap items-center gap-4",
  col: "flex w-full max-w-sm flex-col gap-4",
  grid: "grid w-full max-w-2xl items-start gap-3 md:grid-cols-3",
  stack: "flex w-full flex-col gap-4",
};

export async function Preview({
  file,
  name,
  layout = "row",
  isolate = true,
}: {
  file: string;
  name: string;
  layout?: keyof typeof layouts;
  isolate?: boolean;
}) {
  const demos = await import(`../examples/${file}`);
  const Demo: ComponentType = demos[name];
  const code = await readDemo(file, name);

  return (
    <div className={cn("my-6", isolate && "not-typeset")}>
      <div className="border border-b-0 border-border p-4 md:p-8">
        <div className={layouts[layout]}>
          <Demo />
        </div>
      </div>
      <CodeBlock action={<CopyButton text={code} />}>
        <code>{code}</code>
      </CodeBlock>
    </div>
  );
}
