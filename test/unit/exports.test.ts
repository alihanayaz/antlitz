import { describe, expect, it } from "vitest";
import * as components from "@/components";
import * as core from "@/index";
import * as next from "@/next";

describe("antlitz/next", () => {
  it("has every export of antlitz", () => {
    expect(Object.keys(next)).toEqual(
      expect.arrayContaining(Object.keys(core)),
    );
  });

  it("replaces none of the shared components", () => {
    const exported: Record<string, unknown> = next;
    const replaced = Object.entries(components).filter(
      ([name, component]) => exported[name] !== component,
    );

    expect(replaced).toEqual([]);
  });
});
