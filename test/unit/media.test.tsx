import { act } from "react";
import { describe, expect, it, vi } from "vitest";
import { Avatar, Image } from "@/components";
import { Image as NextImage } from "@/next";
import { mount, render } from "./helpers";

const hero = {
  src: "/_next/static/media/hero.png",
  width: 1200,
  height: 800,
  blurDataURL: "data:image/png;base64,AAAA",
};

describe("Avatar", () => {
  it("names the avatar by alt whatever is on screen", () => {
    const avatar = render(
      <Avatar alt="Ada Lovelace">AL</Avatar>,
    ).firstElementChild!;

    expect(avatar.getAttribute("role")).toBe("img");
    expect(avatar.getAttribute("aria-label")).toBe("Ada Lovelace");
    expect(avatar.querySelector("img")).toBeNull();
    expect(avatar.textContent).toBe("AL");
  });

  it("hides a decorative avatar", () => {
    const avatar = render(<Avatar alt="">AL</Avatar>).firstElementChild!;

    expect(avatar.getAttribute("aria-hidden")).toBe("true");
    expect(avatar.hasAttribute("role")).toBe(false);
  });

  it("falls back to a silhouette without children", () => {
    const avatar = render(<Avatar alt="Someone" />).firstElementChild!;

    expect(avatar.querySelector("svg")).not.toBeNull();
  });

  it("layers the image over the fallback and drops it when it fails", async () => {
    const { container, unmount } = await mount(
      <Avatar src="/missing.png" alt="Grace Hopper">
        GH
      </Avatar>,
    );

    const img = container.querySelector("img")!;
    expect(img.getAttribute("alt")).toBe("");
    expect(container.textContent).toBe("GH");

    await act(async () => {
      img.dispatchEvent(new Event("error"));
    });
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toBe("GH");
    await unmount();
  });

  it("renders no image for an empty source", () => {
    expect(
      render(<Avatar src="  " alt="Ada" />).querySelector("img"),
    ).toBeNull();
  });
});

describe("Image", () => {
  it("lazy-loads by default and takes the fallback for an empty source", () => {
    const img = render(
      <Image src=" " fallback="/fallback.png" alt="Logo" />,
    ).querySelector("img")!;

    expect(img.getAttribute("src")).toBe("/fallback.png");
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.getAttribute("decoding")).toBe("async");
  });
});

describe("antlitz/next Image", () => {
  it("reads a static import's size and blur placeholder", () => {
    const img = render(
      <NextImage src={hero} alt="Hero" placeholder="blur" />,
    ).querySelector("img")!;

    expect(img.hasAttribute("data-nimg")).toBe(true);
    expect(img.getAttribute("width")).toBe("1200");
    expect(img.getAttribute("height")).toBe("800");
    expect(img.getAttribute("style")).toContain("background-image");
  });

  it("derives the height from a static import's proportions", () => {
    const img = render(
      <NextImage src={{ default: hero }} alt="Hero" width={600} />,
    ).querySelector("img")!;

    expect(img.getAttribute("width")).toBe("600");
    expect(img.getAttribute("height")).toBe("400");
  });

  it("gives a filled static import no dimensions", () => {
    const img = render(<NextImage src={hero} alt="Hero" fill />).querySelector(
      "img",
    )!;

    expect(img.getAttribute("data-nimg")).toBe("fill");
    expect(img.hasAttribute("width")).toBe(false);
  });

  it("renders an external URL as a plain img unless asked to optimize", () => {
    const plain = render(
      <NextImage
        src="https://cdn.example.com/a.jpg"
        alt="A"
        width={100}
        height={50}
      />,
    ).querySelector("img")!;
    const optimized = render(
      <NextImage
        src="https://cdn.example.com/a.jpg"
        alt="A"
        width={100}
        height={50}
        unoptimized
        optimize
      />,
    ).querySelector("img")!;

    expect(plain.hasAttribute("data-nimg")).toBe(false);
    expect(plain.getAttribute("src")).toBe("https://cdn.example.com/a.jpg");
    expect(optimized.hasAttribute("data-nimg")).toBe(true);
  });

  it("translates next/image props for a plain img instead of leaking them", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const img = render(
      <NextImage
        src="https://cdn.example.com/a.jpg"
        alt="A"
        width={100}
        height={50}
        fill
        priority
        placeholder="blur"
        blurDataURL="data:image/png;base64,AAAA"
        quality={80}
        className="object-cover"
      />,
    ).querySelector("img")!;

    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
    expect(img.hasAttribute("data-nimg")).toBe(false);
    for (const name of [
      "fill",
      "priority",
      "placeholder",
      "quality",
      "blurdataurl",
      "width",
      "height",
    ]) {
      expect(img.hasAttribute(name)).toBe(false);
    }
    expect(img.className).toContain("absolute inset-0 size-full");
    expect(img.className).toContain("object-cover");
    expect(img.getAttribute("loading")).toBe("eager");
    expect(img.getAttribute("fetchpriority")).toBe("high");
  });

  it("keeps an explicit loading and fetch priority on a plain priority img", () => {
    const img = render(
      <NextImage
        src="https://cdn.example.com/a.jpg"
        alt="A"
        width={100}
        height={50}
        priority
        loading="lazy"
        fetchPriority="low"
      />,
    ).querySelector("img")!;

    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.getAttribute("fetchpriority")).toBe("low");
  });

  it.each(["priority", "preload"] as const)(
    "loads a %s image eagerly through next/image",
    (flag) => {
      for (const src of ["/a.jpg", hero]) {
        const img = render(
          <NextImage
            src={src}
            alt="A"
            width={100}
            height={50}
            {...{ [flag]: true }}
          />,
        ).querySelector("img")!;

        expect(img.hasAttribute("data-nimg")).toBe(true);
        expect(img.getAttribute("loading")).toBe("eager");
      }
    },
  );

  it("renders a local path through next/image", () => {
    const img = render(
      <NextImage src="/a.jpg" alt="A" width={100} height={50} unoptimized />,
    ).querySelector("img")!;

    expect(img.hasAttribute("data-nimg")).toBe(true);
  });
});
