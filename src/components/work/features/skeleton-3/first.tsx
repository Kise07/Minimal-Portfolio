import { FirstIcon, RecentActityIcon } from "@/components/svgs/bento-svg";

export const SkeletonOne = () => {
  return (
    <div>
      <Card>
        <CardItems />
      </Card>
    </div>
  );
};

const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-1 flex-col items-start gap-4 rounded-tl-[16px] border border-transparent bg-white ring-1 shadow-black/10 ring-black/10">
      <div className="flex w-full items-center gap-2 border-b px-4 py-2">
        <RecentActityIcon />
        <p className="text-sm font-bold text-neutral-400">Recent Activity</p>
      </div>
      {children}
    </div>
  );
};

const CardItems = () => {
  const randomColors = [
    "var( --color-blue-500 )",
    "var( --color-green-500 )",
    "var( --color-red-500 )",
  ];
  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="flex size-5 items-center justify-center rounded-sm bg-blue-500 text-white">
          <FirstIcon />
        </div>
        <p className="text-sm text-neutral-300">Personalize Emails</p>
        <p className="text-sm text-neutral-500">
          Personalized Email send to * * * * * @gmail.com
        </p>
      </div>
    </div>
  );
};
