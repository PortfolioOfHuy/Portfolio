"use client";

import { useState } from "react";

type AvatarProps = {
  src: string;
  alt: string;
  initials: string;
};

export function Avatar({ src, alt, initials }: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-accent-light font-serif text-5xl text-accent md:text-6xl">
        {initials}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={() => setHasError(true)}
    />
  );
}
