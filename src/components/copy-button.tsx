import { Button, type ButtonProps } from "./button";
import { CopyElement } from "./copy-button-client";
import { Icon } from "./icon";

export type CopyButtonProps = Omit<
  ButtonProps,
  "asChild" | "children" | "loading" | "type"
> & {
  text: string;
  label?: string;
  copiedLabel?: string;
  failedLabel?: string;
};

const icon = (path: string) => (
  <Icon size={16}>
    <path d={path} />
  </Icon>
);

const icons = {
  idle: icon("M9 9h12v12H9ZM5 15H3V3h12v2"),
  copied: icon("M20 6 9 17l-5-5"),
  failed: icon("M18 6 6 18M6 6l12 12"),
};

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Copy failed",
  variant = "outline",
  size = "xs",
  disabled,
  ...props
}: CopyButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      disabled={disabled}
      {...props}
      asChild
    >
      <CopyElement
        text={text}
        labels={{ idle: label, copied: copiedLabel, failed: failedLabel }}
        icons={size?.startsWith("icon") ? icons : undefined}
        disabled={disabled}
      />
    </Button>
  );
}
