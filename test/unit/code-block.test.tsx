import { describe, expect, it } from "vitest";
import { CodeBlock, type CodeBlockProps } from "@/index";
import { render } from "./helpers";

const gutter = (props: CodeBlockProps) =>
  [...render(<CodeBlock {...props} />).querySelectorAll(".block")].map(
    (line) => line.textContent,
  );

describe("CodeBlock", () => {
  it("numbers each line of the code", () => {
    expect(gutter({ lineNumbers: true, children: "one\n\nthree" })).toEqual([
      "1",
      "2",
      "3",
    ]);
  });

  it("doesn't number the line break at the end", () => {
    const html = "<b>one</b>\n<b>two</b>\n<b></b>";

    expect(
      gutter({ lineNumbers: true, children: <code>{"one\ntwo\n"}</code> }),
    ).toEqual(["1", "2"]);
    expect(
      gutter({
        lineNumbers: true,
        children: <code dangerouslySetInnerHTML={{ __html: html }} />,
      }),
    ).toEqual(["1", "2"]);
  });

  it("counts the lines of nested markup", () => {
    const children = (
      <code>
        <span>one</span>
        {"\n"}
        <span>
          <b>two</b>
        </span>
      </code>
    );

    expect(gutter({ lineNumbers: true, children })).toEqual(["1", "2"]);
  });

  it("marks added and removed lines with a sign", () => {
    const children = "one\ntwo\nthree";
    const changes = { removedLines: [2], addedLines: [3], children };

    expect(gutter(changes)).toEqual([" ", "-", "+"]);
    expect(gutter({ ...changes, lineNumbers: true })).toEqual([
      "1  ",
      "2 -",
      "3 +",
    ]);
  });

  it("keeps the pre a child of the box without props for lines", () => {
    const box = render(<CodeBlock>one</CodeBlock>).firstElementChild!;

    expect(box.innerHTML).toMatch(/^<pre[^>]*>one<\/pre>$/);
  });

  it("has no gutter without numbers or changes", () => {
    expect(gutter({ highlightedLines: [1], children: "one" })).toEqual([]);
  });
});
