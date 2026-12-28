"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

interface HomeMotionContextValue {
  paused: boolean;
  togglePaused: () => void;
}

const HomeMotionContext = createContext<HomeMotionContextValue | null>(null);

export function HomeMotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <HomeMotionContext.Provider
      value={{
        paused,
        togglePaused: () => setPaused((prev) => !prev),
      }}
    >
      <div
        data-motion-paused={paused ? "true" : "false"}
        className="space-y-[76px]"
      >
        {children}
      </div>
    </HomeMotionContext.Provider>
  );
}

export function MotionToggleButton() {
  const context = useContext(HomeMotionContext);
  if (!context) return null;

  const { paused, togglePaused } = context;

  return (
    <button
      type="button"
      onClick={togglePaused}
      aria-pressed={paused}
      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-tile text-ink text-menu hover:bg-mint interactive-color cursor-pointer motion-reduce:hidden"
    >
      {paused ? (
        <>
          <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Resume motion</span>
        </>
      ) : (
        <>
          <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Pause motion</span>
        </>
      )}
    </button>
  );
}
