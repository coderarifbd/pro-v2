"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The closing tile has a short contact form, so it is left out on /contact. */
export function ClosingTile({ children }: { children: ReactNode }) {
  return usePathname() === "/contact" ? null : children;
}
