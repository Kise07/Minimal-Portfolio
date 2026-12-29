"use client";

import { SkeletonOne } from "@/components/work/features/skeleton-3/first";

import { DemoHint } from "./demo-hint";

export function ActivityDemo() {
  return (
    <div className="my-8 w-full min-w-0">
      <div className="overflow-hidden">
        <SkeletonOne />
      </div>
      <DemoHint className="mt-4 ml-auto pr-1" direction="up">
        Scroll past this card and back up to replay the animation.
      </DemoHint>
    </div>
  );
}
