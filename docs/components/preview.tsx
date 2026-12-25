import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import { CodeBlock, CopyButton, cn } from "antlitz";

const examplesDir = path.join(process.cwd(), "examples");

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
  const source = await readFile(path.join(examplesDir, `${file}.tsx`), "utf8");
  const code = extract(source, name, file);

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

function extract(source: string, name: string, file: string) {
  const start = source.indexOf(`export function ${name}(`);
  if (start === -1) {
    throw new Error(`examples/${file}.tsx exports no demo named "${name}".`);
  }
  return source.slice(start, source.indexOf("\n}", start) + 2);
}
