"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-[18px] bg-tile px-5 py-4 flex flex-wrap items-center justify-between gap-3">
      <div className="space-y-0.5 min-w-0">
        <p className="text-[14px] text-muted">Email</p>
        <a
          href={`mailto:${email}`}
          className="text-[17px] font-semibold text-ink hover:text-green interactive-color break-all"
        >
          {email}
        </a>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-page text-ink text-[14px] font-medium hover:bg-green hover:text-tile interactive-color cursor-pointer shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
