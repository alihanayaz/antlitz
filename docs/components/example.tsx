import { CodeBlock, CopyButton } from "antlitz";
import { Link } from "antlitz/next";
import { readExample } from "@/lib/sources";

export function ExampleFrame({ name, title }: { name: string; title: string }) {
  return (
    <figure className="not-typeset my-6 flex flex-col gap-3">
      <iframe
        src={`/demo/${name}`}
        title={title}
        loading="lazy"
        className="h-160 w-full border border-border"
      />
      <figcaption className="text-sm">
        <Link href={`/demo/${name}`} target="_blank">
          Open it in a new tab
        </Link>
      </figcaption>
    </figure>
  );
}

export async function ExampleCode({ name }: { name: string }) {
  const code = await readExample(name);

  return (
    <CodeBlock action={<CopyButton text={code} />}>
      <code>{code}</code>
    </CodeBlock>
  );
}
