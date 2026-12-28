"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

interface ProjectLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => unknown;
};

export function ProjectLink({ href, className, children }: ProjectLinkProps) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const doc = document as DocumentWithTransition;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (typeof doc.startViewTransition === "function" && !prefersReduced) {
      event.preventDefault();
      doc.startViewTransition(() => {
        router.push(href);
      });
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
