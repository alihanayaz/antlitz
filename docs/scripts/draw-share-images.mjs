import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { ImageResponse } from "next/og.js";
import { createElement } from "react";
import { ink, letters, paper, squares } from "./letters.mjs";

const docsDir = join(import.meta.dirname, "..");
const appDir = join(docsDir, "app");
const font = readFileSync(
  join(docsDir, "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf"),
);

const size = { width: 1200, height: 630 };

const pages = readdirSync(appDir, { recursive: true, encoding: "utf8" }).filter(
  (file) => file.endsWith("page.mdx"),
);

for (const page of pages) {
  const source = readFileSync(join(appDir, page), "utf8");
  const [, title] = source.match(/pageMetadata\("(.+?)"\)/);
  const image = join(appDir, dirname(page), "opengraph-image");

  writeFileSync(`${image}.png`, await draw(title, letters[title]));
  writeFileSync(
    `${image}.alt.txt`,
    `“${title}” in the mouth of a block letter a with two eyes`,
  );
}

console.log(`images: ${pages.length} pages -> docs/app/**/opengraph-image.png`);

function draw(
  title,
  {
    eyes = squares,
    mouth = "",
    background = paper,
    unit = 30,
    x = 0,
    y = 0,
    style,
  } = {},
) {
  const letter = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size.width} ${size.height}">
      <g transform="translate(${x} ${y}) scale(${unit})">
        <path d="M0 3h36v14H0Z" fill="${paper}"/>
        <path d="M0 0h40v21H0V7h36V3H0ZM4 10v7h32v-7Z" fill="${ink}"/>
        ${eyes}
        ${mouth}
      </g>
    </svg>`;

  const image = new ImageResponse(
    createElement(
      "div",
      { style: { display: "flex", background } },
      createElement("img", {
        src: `data:image/svg+xml,${encodeURIComponent(letter)}`,
        ...size,
      }),
      createElement(
        "div",
        {
          style: {
            position: "absolute",
            left: x + 4 * unit,
            top: y + 10 * unit,
            width: 32 * unit,
            height: 7 * unit,
            paddingLeft: 1.25 * unit,
            display: "flex",
            alignItems: "center",
            color: ink,
            fontSize: 5.33 * unit,
            lineHeight: 0.95,
            letterSpacing: "-0.045em",
            ...style,
          },
        },
        title,
      ),
    ),
    { ...size, fonts: [{ name: "Geist", data: font, weight: 600 }] },
  );

  return image.bytes();
}
