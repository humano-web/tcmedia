"use client";

import { useTransition } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { startPageTransition } from "@/components/page-transition";

export function Link({
  href,
  children,
  replace,
  onClick,
  target,
  ...rest
}: Parameters<typeof NextLink>[0]) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  return (
    <NextLink
      href={href}
      target={target}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          target === "_blank" ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }

        const url = href.toString();
        if (!url.startsWith("/")) {
          return;
        }

        e.preventDefault();
        startPageTransition();
        startTransition(() => {
          window.setTimeout(() => {
            if (replace) {
              router.replace(url);
            } else {
              router.push(url);
            }
          }, 160);
        });
      }}
      {...rest}
    >
      {children}
    </NextLink>
  );
}

export default Link;
