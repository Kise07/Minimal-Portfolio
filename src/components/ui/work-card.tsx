import { useState } from "react";

import Link from "next/link";

import { IconArrowRight } from "@tabler/icons-react";

import { RefreshIcon } from "../svgs/svgs";
import {
  AnimateBackground,
  AnimateText,
  CardsGrid,
  DotPatterns,
  ExpendedButtons,
  FirstSkeletonTwo,
  HoverExit,
  MagneticButtonDemo,
  MovingAvatar,
  NavbarLayout,
  SecondSkeletonOne,
  SkewedButton,
  SkewedButtonSecond,
  SubmitButton,
  TestSectionHeading,
  TextLoopBasic,
  ThirdSkeletonOne,
} from "../work";

export const WorkCard = ({
  name,
  category,
  component: Component,
  href,
}: {
  name: string;
  category: string;
  component: React.ComponentType;
  href?: string;
}) => {
  const [key, setKey] = useState(0);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="flex flex-col rounded-xl border border-neutral-200 bg-neutral-50 p-2 select-none dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex flex-1 items-center justify-center overflow-hidden rounded-lg">
        <Component key={key} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {name}
          </h3>
          {href && (
            <Link
              href={href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:focus-visible:outline-neutral-100"
            >
              Read case study
              <IconArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                stroke={2}
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            {category}
          </span>
          <button
            onClick={() => setKey((k) => k + 1)}
            className="rounded-md p-1 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700"
            aria-label={`Refresh ${name}`}
          >
            <RefreshIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export const WORKS = [
  {
    name: "Recent Activity Card",
    category: "Card Animation",
    component: ThirdSkeletonOne,
    href: "/case-studies/recent-activity",
  },
  {
    name: "Web UI-1",
    category: "Card Hover Effect",
    component: FirstSkeletonTwo,
  },
  {
    name: "Web UI-2",
    category: "Card Auto Effect",
    component: SecondSkeletonOne,
  },
  { name: "Animate Text", category: "Text Animation", component: AnimateText },
  {
    name: "Submit Button",
    category: "Button Animation",
    component: SubmitButton,
  },
  {
    name: "Navbar Layout",
    category: "Navigation",
    component: NavbarLayout,
  },
  {
    name: "Section Heading",
    category: "Section Animation",
    component: TestSectionHeading,
  },
  {
    name: "Dot Patterns",
    category: "Background Effect",
    component: DotPatterns,
  },
  {
    name: "Magnetic Button",
    category: "Cursor Interaction",
    component: MagneticButtonDemo,
  },
  {
    name: "Text Loop",
    category: "Text Animation",
    component: TextLoopBasic,
  },
  {
    name: "Animate Background",
    category: "Background Effect",
    component: AnimateBackground,
  },
  { name: "Hover Exit", category: "Card Animation", component: HoverExit },
  {
    name: "Skewed Buttons",
    category: "Hover Effects",
    component: SkewedButtonSecond,
  },
  { name: "Skewed Button", category: "3D Tilt", component: SkewedButton },
  {
    name: "Moving Avatar",
    category: "Position Animation",
    component: MovingAvatar,
  },
  { name: "Cards Grid", category: "Layout Animation", component: CardsGrid },
  {
    name: "Expanded Buttons",
    category: "Toggle Animation",
    component: ExpendedButtons,
  },
];
