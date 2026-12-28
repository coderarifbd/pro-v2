import type { ReactNode } from "react";

interface CalloutProps {
  title?: string;
  tone?: "mint" | "page";
  children: ReactNode;
}

export function Callout({ title, tone = "mint", children }: CalloutProps) {
  return (
    <aside
      className={`my-6 rounded-[20px] p-6 space-y-2 ${
        tone === "mint" ? "bg-mint text-ink" : "bg-page text-ink"
      }`}
    >
      {title && (
        <p className="text-[18px] font-semibold text-ink">{title}</p>
      )}
      <div className="text-[17px] leading-[1.55] text-ink">{children}</div>
    </aside>
  );
}
