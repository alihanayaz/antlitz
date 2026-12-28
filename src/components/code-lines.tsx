import * as React from "react";
import { cn } from "@/lib";

export type CodeLinesProps = {
  lineNumbers?: boolean;
  highlightedLines?: number[];
  addedLines?: number[];
  removedLines?: number[];
};

type LinesProps = Required<CodeLinesProps> & { className: string };

type MarkupProps = {
  children?: React.ReactNode;
  dangerouslySetInnerHTML?: { __html: string | TrustedHTML };
};

function textOf(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (!React.isValidElement<MarkupProps>(node)) return "";

  const { children, dangerouslySetInnerHTML: html } = node.props;
  return html ? String(html.__html).replace(/<[^>]*>/g, "") : textOf(children);
}

export function LineMarks({
  highlightedLines,
  addedLines,
  removedLines,
  className,
}: LinesProps) {
  const marks = [
    ...highlightedLines.map((line) => ({
      line,
      look: "border-s-2 border-primary bg-foreground/7",
    })),
    ...addedLines.map((line) => ({ line, look: "bg-success-soft" })),
    ...removedLines.map((line) => ({ line, look: "bg-danger-soft" })),
  ];

  return (
    <div
      aria-hidden="true"
      className={cn(
        className,
        "absolute inset-0 grid auto-rows-[1lh] px-0 print:hidden",
      )}
    >
      {marks.map(({ line, look }) => (
        <span
          key={`${line} ${look}`}
          className={look}
          style={{ gridArea: `${line} / 1` }}
        />
      ))}
    </div>
  );
}

export function LineGutter({
  lineNumbers,
  highlightedLines,
  addedLines,
  removedLines,
  code,
  className,
}: LinesProps & { code: React.ReactNode }) {
  const changed = [...addedLines, ...removedLines];
  const marked = [...highlightedLines, ...changed];
  const lines = textOf(code).replace(/\n$/, "").split("\n");
  const length = Math.max(lines.length, ...changed);

  const signOf = (line: number) => {
    if (addedLines.includes(line)) return "+";
    return removedLines.includes(line) ? "-" : " ";
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        className,
        "relative pe-2 text-end font-mono whitespace-pre text-foreground-subtle select-none print:hidden",
      )}
    >
      {Array.from({ length }, (_, index) => index + 1).map((line) => (
        <span
          key={line}
          className={cn("block", marked.includes(line) && "text-foreground")}
        >
          {lineNumbers && line}
          {lineNumbers && changed.length > 0 && " "}
          {changed.length > 0 && signOf(line)}
        </span>
      ))}
    </div>
  );
}
