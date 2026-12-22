"use client";

import { useEffect, useState } from "react";

const labels = { idle: "Copy", copied: "Copied", failed: "Copy failed" };
const announcements = {
  idle: "",
  copied: "Copied to clipboard",
  failed: "Could not copy",
};

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" className="link" onClick={copy}>
        {labels[status]}
      </button>
      <span role="status" className="sr-only">
        {announcements[status]}
      </span>
    </>
  );
}
