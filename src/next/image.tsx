import NextImage, {
  type ImageProps as NextImageProps,
  type StaticImageData,
} from "next/image";
import {
  Image as BaseImage,
  type ImageProps as BaseImageProps,
} from "@/components/image";
import { cn, isExternalLink } from "@/lib";

export type ImageProps = Omit<BaseImageProps, "as" | "src"> &
  Omit<NextImageProps, keyof BaseImageProps | "as"> & {
    src: NextImageProps["src"];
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

function plainImageProps(props: Omit<ImageProps, "src" | "optimize">) {
  const rest = Object.fromEntries(
    Object.entries(props).filter(([key]) => !NEXT_ONLY_PROPS.has(key)),
  ) as Omit<BaseImageProps, "src">;

  return {
    ...rest,
    width: props.fill ? undefined : rest.width,
    height: props.fill ? undefined : rest.height,
    fetchPriority:
      rest.fetchPriority ??
      (props.priority || props.preload ? ("high" as const) : undefined),
    className: cn(props.fill && "absolute inset-0 size-full", rest.className),
  };
}

export function Image({ src, optimize = false, ...rest }: ImageProps) {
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
