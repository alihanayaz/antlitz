import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { LineGutter, LineMarks, type CodeLinesProps } from "./code-lines";
import { radius } from "./variants";

const codeBlockVariants = cva("overflow-hidden", {
  variants: {
    variant: {
      soft: "bg-muted",
      outline: "border border-border bg-muted-subtle",
      plain: "bg-transparent",
    },
    radius,
  },
  defaultVariants: {
    variant: "outline",
    radius: "base",
  },
});

const headerVariants = cva(
  "flex items-center gap-2 border-b border-border font-medium",
  {
    variants: {
      size: {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-5 py-2.5 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const bodyVariants = cva("", {
  variants: {
    size: {
      sm: "p-3 text-xs",
      md: "p-4 text-sm",
      lg: "p-5 text-base",
    },
  },
  defaultVariants: { size: "md" },
});

const pre = cn(
  "relative min-w-0 flex-1 overflow-x-auto border-0 bg-transparent font-mono",
  "print:overflow-visible print:wrap-anywhere print:whitespace-pre-wrap",
  "focus-visible:-outline-offset-2",
  "[&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-mono [&_code]:[font-size:inherit] [&_code]:text-inherit",
);

export type CodeBlockProps = Omit<
  React.HTMLAttributes<HTMLPreElement>,
  "title"
> &
  VariantProps<typeof codeBlockVariants> &
  VariantProps<typeof headerVariants> &
  CodeLinesProps & {
    title?: React.ReactNode;
    action?: React.ReactNode;
    ref?: React.Ref<HTMLPreElement>;
  };

export function CodeBlock({
  title,
  action,
  lineNumbers = false,
  highlightedLines = [],
  addedLines = [],
  removedLines = [],
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: CodeBlockProps) {
  const body = bodyVariants({ size });
  const lines = { lineNumbers, highlightedLines, addedLines, removedLines };
  const hasGutter = lineNumbers || addedLines.length + removedLines.length > 0;
  const code = (
    <pre
      ref={ref}
      tabIndex={0}
      className={cn(pre, body, hasGutter && "ps-2")}
      {...props}
    />
  );

  return (
    <div className={cn(codeBlockVariants({ variant, radius }), className)}>
      {(title || action) && (
        <div className={headerVariants({ size })}>
          {title}
          {action && <span className="ms-auto">{action}</span>}
        </div>
      )}
      {hasGutter || highlightedLines.length > 0 ? (
        <div className="relative flex">
          <LineMarks {...lines} className={body} />
          {hasGutter && <LineGutter {...lines} code={code} className={body} />}
          {code}
        </div>
      ) : (
        code
      )}
    </div>
  );
}
