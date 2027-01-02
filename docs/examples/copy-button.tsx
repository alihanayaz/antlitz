"use client";

import {
  Button,
  CodeBlock,
  CopyButton,
  Icon,
  Input,
  Text,
  useCopy,
} from "antlitz";
import { ICON_SIZES, SIZES } from "./shared";

const COMMAND = "pnpm add antlitz";
const LINK = "https://antlitz.alihanayaz.com";

export function Basic() {
  return <CopyButton text="pnpm add antlitz" />;
}

export function Sizes() {
  return (["xs", ...SIZES] as const).map((size) => (
    <CopyButton key={size} size={size} text={COMMAND} />
  ));
}

export function IconSizes() {
  return ICON_SIZES.map((size) => (
    <CopyButton key={size} size={size} text={COMMAND} />
  ));
}

export function Code() {
  return (
    <CodeBlock title="Terminal" action={<CopyButton text={COMMAND} />}>
      {COMMAND}
    </CodeBlock>
  );
}

export function Fields() {
  return (
    <Input
      aria-label="Link to this page"
      readOnly
      value={LINK}
      end={
        <CopyButton
          text={LINK}
          label="Copy link"
          copiedLabel="Link copied"
          variant="ghost"
          size="icon-sm"
        />
      }
    />
  );
}

export function Hook() {
  const { status, copy } = useCopy();

  return (
    <>
      <Button variant="outline" onClick={() => copy(LINK)}>
        <Icon size={16}>
          <path d="M12 16V3M7 8l5-5 5 5M5 13v8h14v-8" />
        </Icon>
        Share
      </Button>
      <Text as="span" size="sm" tone="muted" role="status">
        {status === "copied" && "Link copied"}
        {status === "failed" && "Copy failed"}
      </Text>
    </>
  );
}
