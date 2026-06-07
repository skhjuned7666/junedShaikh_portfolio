"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { imageFallbacks } from "@/lib/images";

type PortfolioImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
  fallbackKey?: keyof typeof imageFallbacks | "project" | "gallery";
};

export function PortfolioImage({
  src,
  alt,
  fallbackKey = "gallery",
  className,
  ...props
}: PortfolioImageProps) {
  const fallback = imageFallbacks[fallbackKey] ?? imageFallbacks.gallery;
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      {...props}
      src={hasError ? fallback : imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setImgSrc(fallback);
        }
      }}
    />
  );
}
