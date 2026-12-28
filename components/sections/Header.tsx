"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import type { Profile } from "@/lib/validation";
import { Button } from "@/components/ui/Button";

interface HeaderProps {
  navigation: Profile["navigation"];
}

export function Header({ navigation }: HeaderProps) {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-[20px] z-40 w-full">
        <div className="bg-tile rounded-[24px] px-5 sm:px-7 h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-[20px] font-semibold tracking-[-0.02em] text-ink hover:text-green interactive-color"
          >
            {profile.name}
          </Link>

          {/* Desktop navigation (>= 768px) */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-2 lg:gap-3"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-menu px-3.5 py-2 rounded-[14px] interactive-color ${
                    active
                      ? "bg-mint text-ink"
                      : "text-ink hover:text-green"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button href="/contact" variant="primary" size="sm" className="ml-2">
              {profile.copy.primaryCta}
            </Button>
          </nav>

          {/* Mobile menu button (< 768px) */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenPathname(pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-panel"
            aria-label={profile.copy.menuOpenLabel}
            className="md:hidden inline-flex items-center gap-2 h-11 px-4 rounded-[14px] bg-page text-ink text-menu hover:bg-mint interactive-color cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Full-screen white mobile menu panel */}
      {menuOpen && (
        <div
          id="mobile-menu-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-tile p-[20px] flex flex-col justify-between overflow-y-auto md:hidden"
        >
          <div className="flex items-center justify-between h-[72px] px-3">
            <Link
              href="/"
              onClick={() => setOpenPathname(null)}
              className="text-[20px] font-semibold tracking-[-0.02em] text-ink"
            >
              {profile.name}
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setOpenPathname(null);
                menuButtonRef.current?.focus();
              }}
              aria-label={profile.copy.menuCloseLabel}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-page text-ink hover:bg-mint interactive-color cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile menu links"
            className="flex flex-col gap-3 px-3 my-auto"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenPathname(null)}
                  className={`text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] py-2 px-4 rounded-[16px] interactive-color ${
                    active ? "bg-mint text-ink" : "text-ink hover:text-green"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="px-3 pb-4">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full"
            >
              {profile.copy.primaryCta}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
