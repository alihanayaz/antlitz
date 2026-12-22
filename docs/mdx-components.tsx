import { isValidElement, type ComponentProps, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "antlitz";
import { CopyButton } from "@/components/copy-button";
import { Preview } from "@/components/preview";
import { PropsTable } from "@/components/props-table";
import { TokenTable } from "@/components/token-table";

function textOf(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

function anchored(Tag: "h2" | "h3") {
  return function Anchored({ children, ...props }: ComponentProps<"h2">) {
    const id = textOf(children).toLowerCase().replace(/\W+/g, "-");
    return (
      <Tag id={id} className="scroll-mt-8" {...props}>
        <a href={`#${id}`} className="no-underline hover:underline">
          {children}
        </a>
      </Tag>
    );
  };
}

function Pre({ children, ...props }: ComponentProps<"pre">) {
  return (
    <CodeBlock
      action={<CopyButton text={textOf(children).trimEnd()} />}
      {...props}
    >
      {children}
    </CodeBlock>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Preview,
    PropsTable,
    TokenTable,
    pre: Pre,
    h2: anchored("h2"),
    h3: anchored("h3"),
    ...components,
  };
}
