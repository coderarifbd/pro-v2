"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[16/10] rounded-[24px] overflow-hidden bg-mint select-none">
        {/* After image (full width) */}
        <Image
          src={afterSrc}
          alt={`${title} after redesign`}
          fill
          sizes="(max-width: 1024px) 100vw, 1320px"
          className="object-cover object-top"
        />

        {/* Before image (clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={`${title} before redesign`}
            fill
            sizes="(max-width: 1024px) 100vw, 1320px"
            className="object-cover object-top"
          />
        </div>

        {/* Vertical divider */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-tile pointer-events-none"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ink text-tile flex items-center justify-center">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-[12px] bg-ink text-tile text-[14px] font-medium pointer-events-none">
          Before
        </span>
        <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-[12px] bg-green text-tile text-[14px] font-medium pointer-events-none">
          After
        </span>
      </div>

      {/* Keyboard-accessible range control */}
      <div className="flex items-center gap-4">
        <label
          htmlFor="before-after-range"
          className="text-[16px] font-medium text-muted shrink-0"
        >
          Compare before and after ({position}%)
        </label>
        <input
          id="before-after-range"
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="w-full accent-green cursor-pointer"
        />
      </div>
    </div>
  );
}
