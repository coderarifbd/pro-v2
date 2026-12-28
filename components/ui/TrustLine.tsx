import { Star, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";

interface TrustLineProps {
  tone?: "light" | "dark";
  showCheckedDate?: boolean;
  className?: string;
}

export function TrustLine({
  tone = "light",
  showCheckedDate = false,
  className = "",
}: TrustLineProps) {
  const isDark = tone === "dark";

  return (
    <div className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <a
        href={profile.fiverr.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 text-[16px] font-medium interactive-color ${
          isDark
            ? "text-tile hover:text-mint"
            : "text-ink hover:text-green"
        }`}
      >
        <Star
          className={`w-4 h-4 shrink-0 ${
            isDark ? "fill-mint text-mint" : "fill-green text-green"
          }`}
          aria-hidden="true"
        />
        <span>{profile.copy.trustLine}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
      {showCheckedDate && (
        <span
          className={`text-[14px] ${
            isDark ? "text-mint" : "text-muted"
          }`}
        >
          (checked {profile.fiverr.checkedDate})
        </span>
      )}
    </div>
  );
}
