import NextImage, { type ImageProps, type StaticImageData } from "next/image";
import {
  Image as BaseImage,
  type ImageProps as BaseImageProps,
} from "@/components";
import { cn, isExternalLink } from "@/lib";

export type NextImageProps = Omit<BaseImageProps, "as" | "src"> &
  Omit<ImageProps, keyof BaseImageProps | "as"> & {
    src: ImageProps["src"];
    optimize?: boolean;
  };

const NEXT_ONLY_PROPS = new Set([
  "fill",
  "loader",
  "quality",
  "preload",
  "priority",
  "placeholder",
  "blurDataURL",
  "unoptimized",
  "overrideSrc",
  "onLoadingComplete",
  "layout",
  "objectFit",
  "objectPosition",
  "lazyBoundary",
  "lazyRoot",
]);

function plainImageProps(props: Omit<NextImageProps, "src" | "optimize">) {
  const eager = props.priority || props.preload;
  const rest = Object.fromEntries(
    Object.entries(props).filter(([key]) => !NEXT_ONLY_PROPS.has(key)),
  ) as Omit<BaseImageProps, "src">;

  return {
    ...rest,
    width: props.fill ? undefined : rest.width,
    height: props.fill ? undefined : rest.height,
    loading: eager ? ("eager" as const) : rest.loading,
    fetchPriority: eager ? ("high" as const) : rest.fetchPriority,
    className: cn(props.fill && "absolute inset-0 size-full", rest.className),
  };
}

export function Image({ src, optimize = false, ...rest }: NextImageProps) {
  const props = {
    ...rest,
    loading:
      rest.loading ?? (rest.priority || rest.preload ? "eager" : undefined),
  };

  if (typeof src !== "string") {
    const data: StaticImageData = "default" in src ? src.default : src;
    const width = props.width ?? data.width;
    const height =
      props.height ??
      (props.width === undefined
        ? data.height
        : Math.round((Number(props.width) * data.height) / data.width));

    const resolved = {
      ...props,
      width: props.fill ? undefined : width,
      height: props.fill ? undefined : height,
      blurDataURL: props.blurDataURL ?? data.blurDataURL,
    };

    return <BaseImage {...resolved} src={data.src} as={NextImage} />;
  }

  if (isExternalLink(src) && !optimize) {
    return <BaseImage {...plainImageProps(props)} src={src} />;
  }

  return <BaseImage {...props} src={src} as={NextImage} />;
}
