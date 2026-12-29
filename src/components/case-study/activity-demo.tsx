"use client";

import { useState } from "react";

import { ReplayButton } from "@/components/ui/replay-button";
import { SkeletonOne } from "@/components/work/features/skeleton-3/first";

import { DemoHint } from "./demo-hint";

export function ActivityDemo() {
  const [key, setKey] = useState(0);

  return (
    <div className="my-8 w-full min-w-0">
      <div className="overflow-hidden">
        <SkeletonOne key={key} />
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-end gap-3">
        <DemoHint className="pr-1" direction="up">
          Scroll past this card and back up, or press Replay to run the
          animation again.
        </DemoHint>
        <ReplayButton
          onReplay={() => setKey((k) => k + 1)}
          ariaLabel="Replay activity card animation"
          text="Replay"
        />
      </div>
    </div>
  );
}
