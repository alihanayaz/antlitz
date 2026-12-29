import { isValidElement, type ComponentProps, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { CodeBlock, CopyButton } from "antlitz";
import { ExampleCode, ExampleFrame } from "@/components/example";
import { Preview } from "@/components/preview";
import { PropsTable } from "@/components/props-table";
import { ThemeTrial } from "@/components/theme-trial";
import { TokenTable } from "@/components/token-table";
import { headingId } from "@/lib/pages";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ExampleCode,
    ExampleFrame,
    Preview,
    PropsTable,
    ThemeTrial,
    TokenTable,
    h2: SectionHeading,
    pre: CodeSample,
    ...components,
  };
}

function SectionHeading({ children, ...props }: ComponentProps<"h2">) {
  const id = headingId(textOf(children));

  return (
    <h2 id={id} className="scroll-mt-8" {...props}>
      <a href={`#${id}`} className="no-underline hover:underline">
        {children}
      </a>
    </h2>
  );
}

function CodeSample({ children, ...props }: ComponentProps<"pre">) {
  return (
    <CodeBlock
      action={<CopyButton text={textOf(children).trimEnd()} />}
      {...props}
    >
      {children}
    </CodeBlock>
  );
}

function textOf(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}
