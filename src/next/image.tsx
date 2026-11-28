import NextImage, { type ImageProps, type StaticImageData } from "next/image";
import {
  Image as BaseImage,
  type ImageProps as BaseImageProps,
} from "@/components";
import { isExternalLink } from "@/lib";

export type NextImageProps = Omit<BaseImageProps, "as" | "src"> &
  Omit<ImageProps, keyof BaseImageProps | "as"> & {
    src: ImageProps["src"];
    optimize?: boolean;
  };

export function Image({ src, optimize = false, ...props }: NextImageProps) {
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

  return (
    <BaseImage
      {...props}
      src={src}
      as={isExternalLink(src) && !optimize ? undefined : NextImage}
    />
  );
}
