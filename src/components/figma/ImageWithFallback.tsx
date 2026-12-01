"use client";
import Image from "next/image";
import { useState } from "react";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
  /**
   * Largeur d'affichage de l'image selon l'écran, pour que Next.js serve la bonne taille.
   * Le parent doit être en position relative et avoir des dimensions (l'image le remplit).
   */
  sizes: string;
};

export function ImageWithFallback({ src, alt, className, sizes }: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false);

  if (didError) {
    return (
      <div className={className ? `image-fallback ${className}` : "image-fallback"}>
        <div className="image-fallback__inner">
          {/* eslint-disable-next-line @next/next/no-img-element -- data URI de secours, pas d'optimisation utile */}
          <img src={ERROR_IMG_SRC} alt={alt} data-original-url={src} />
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      fill
      sizes={sizes}
      onError={() => setDidError(true)}
    />
  );
}
