"use client";

import { IconClock } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";

import {
  FifthIcon,
  FirstIcon,
  FourthIcon,
  RecentActityIcon,
  SecondIcon,
  SeventhIcon,
  SixthIcon,
  ThirdIcon,
} from "@/components/svgs/bento-svg";
import { cn } from "@/lib/utils";

export const SkeletonOne = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardItems = [
    {
      icon: <FirstIcon />,
      iconClassName: "bg-blue-500",
      title: "Personalized Email",
      description: "Personalized Email sent to ***** @gmail.com",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-neutral-200 px-1 py-0.5">
          <IconClock className="size-3 dark:text-neutral-500" />
          <p className="text-xs font-bold text-neutral-500">15s</p>
        </div>
      ),
    },
    {
      icon: <SecondIcon />,
      iconClassName: "bg-red-500",
      title: "Peer Review",
      description:
        "Reviewed and approved 2 outputs from Content Drafting Agent ...",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-red-200 bg-red-100 px-1 py-0.5">
          <p className="text-xs font-bold text-red-700">FAILED</p>
        </div>
      ),
    },
    {
      icon: <ThirdIcon />,
      iconClassName: "bg-orange-500",
      title: "Content Drafting",
      description: "Generated draft campaign brief",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-orange-200 bg-orange-100 px-1 py-0.5">
          <p className="text-xs font-bold text-orange-700">PROCESSING</p>
        </div>
      ),
    },
    {
      icon: <FourthIcon />,
      iconsClassName: "bg-black",
      title: "Admin Approval",
      description: "Final approval of marketing copy before publishing",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-orange-200 bg-orange-100 px-1 py-0.5">
          <p className="text-xs font-bold text-orange-700">PROCESSING</p>
        </div>
      ),
    },
    {
      icon: <FifthIcon />,
      iconClassName: "bg-purple-500",
      title: "Weekly Campaign Report",
      description: "Generated campaign performance report",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-neutral-200 px-1 py-0.5">
          <IconClock className="size-3 dark:text-neutral-500" />
          <p className="text-xs font-bold text-neutral-500">2m</p>
        </div>
      ),
    },
    {
      icon: <SixthIcon />,
      iconClassName: "bg-red-500",
      title: "SEO Audit",
      description:
        "Reviewed and approved 2 outputs from Content Drafting Agent",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-red-200 bg-red-100 px-1 py-0.5">
          <p className="text-xs font-bold text-red-700">FAILED</p>
        </div>
      ),
    },
    {
      icon: <SeventhIcon />,
      iconClassName: "bg-orange-500",
      title: "Price Monitoring Agent",
      description: "Generated draft campaign brief",
      badge: (
        <div className="flex items-center gap-1 rounded-md border border-orange-200 bg-orange-100 px-1 py-0.5">
          <p className="text-xs font-bold text-orange-700">PROCESSING</p>
        </div>
      ),
    },
  ];
  return (
    <div
      className={cn(
        "gap-2 rounded-t-3xl border border-neutral-200 bg-neutral-100 px-2 pt-2",
        "flex flex-1 flex-col"
      )}
    >
      <Card>
        {cardItems.map((item, idx) => (
          <motion.li
            key={item.title}
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={
              shouldReduceMotion
                ? { duration: 0, delay: 0 }
                : { duration: 0.5, delay: idx * 0.1 }
            }
            className="w-full"
          >
            <CardItem
              index={idx}
              key={item.title}
              icon={item.icon}
              iconClassName={item.iconClassName}
              title={item.title}
              description={item.description}
              badge={item.badge}
            />
          </motion.li>
        ))}
      </Card>
    </div>
  );
};

const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-full w-full min-w-0 flex-col items-start gap-4 rounded-t-2xl border border-transparent bg-white ring-1 shadow-black/10 ring-black/10">
      <div className="flex w-full items-center gap-2 border-b px-4 py-2 dark:text-neutral-800">
        <RecentActityIcon />
        <p className="text-sm font-bold text-neutral-800">Recent Activity</p>
      </div>
      <ul role="list" className="m-0 flex w-full list-none flex-col gap-4 p-0">
        {children}
      </ul>
    </div>
  );
};

const CardItem = ({
  icon,
  iconClassName,
  title,
  badge,
  description,
  index,
}: {
  icon: React.ReactNode;
  iconClassName?: string;
  title: string;
  description: string;
  badge: React.ReactNode;
  index: number;
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex items-center justify-between overflow-hidden pl-2 md:pl-4">
      <div className="flex items-center gap-2">
        <div
          aria-hidden="true"
          className={cn(
            "flex size-5 items-center justify-center rounded-sm bg-blue-500 text-white",
            iconClassName
          )}
        >
          {icon}
        </div>
        <p className="text-sm text-neutral-600">{title}</p>
        {badge}
      </div>
      <motion.p className="w-full max-w-8 flex-nowrap pl-2 text-left text-sm whitespace-nowrap text-neutral-600 lg:max-w-lg">
        <span className="sr-only">{description}</span>

        <span aria-hidden="true">
          {shouldReduceMotion
            ? description
            : description.split("").map((item, idx) => (
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ delay: idx * 0.01 + index * 0.1 }}
                  key={idx}
                >
                  {item}
                </motion.span>
              ))}
        </span>
      </motion.p>
    </div>
  );
};
