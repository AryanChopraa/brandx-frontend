import { useState } from "react";
import type { OverviewResponse } from "../api/types";

const format = (n: number) => n.toLocaleString("en-IN");

type Props = {
  data: OverviewResponse["stats"];
  expanded?: boolean;
  onToggleExpanded?: () => void;
};

export function StatsSummary({ data, expanded: expandedProp, onToggleExpanded }: Props) {
  const [localExpanded, setLocalExpanded] = useState(false);
  const expanded = expandedProp ?? localExpanded;
  const toggleExpanded = () => {
    if (onToggleExpanded) {
      onToggleExpanded();
      return;
    }
    setLocalExpanded((x) => !x);
  };
  const primaryStats = [
    {
      top: { title: "Total Subscribers", value: format(data.subscribersFollowers) },
      bottom: { title: "Likes", value: format(Math.round(data.totalEngagement * 0.62)) },
    },
    {
      top: { title: "Video Count", value: format(data.postsCount) },
      bottom: { title: "Dislikes", value: format(Math.round(data.totalEngagement * 0.11)) },
    },
    {
      top: { title: "Views", value: format(Math.round(data.totalReach * 0.78)) },
      bottom: { title: "Subscribers Lost", value: format(data.viewMore.subscribersLost) },
    },
    {
      top: { title: "Watch Time (minutes)", value: format(data.watchTimeMinutes) },
      bottom: { title: "Subscribers Gained", value: format(data.viewMore.subscribersGained) },
    },
  ];
  const secondaryStats = [
    { title: "Comments", value: format(data.viewMore.commentsCount) },
    { title: "Shares", value: format(data.viewMore.sharesCount) },
    { title: "Saves", value: format(data.viewMore.savesCount) },
    { title: "Subscribers Gained", value: format(data.viewMore.subscribersGained) },
    { title: "Subscribers Lost", value: format(data.viewMore.subscribersLost) },
  ];

  return (
    <section className="rounded-lg border border-[#E0E0E0] bg-[#F6F6F6] px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4">
        {primaryStats.map((item, idx) => (
          <ColumnStat
            key={item.top.title}
            top={item.top}
            bottom={item.bottom}
            className={idx < primaryStats.length - 1 ? "border-r border-gray-200 pr-6" : ""}
          />
        ))}
      </div>
      {expanded ? (
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-dotted border-[#E0E0E0] pt-5 md:grid-cols-5">
          {secondaryStats.map((item, idx) => (
            <Stat
              key={item.title}
              title={item.title}
              value={item.value}
              className={idx > 0 ? "border-l border-dotted border-[#E0E0E0]" : ""}
            />
          ))}
        </div>
      ) : null}
      <div className="mt-5 border-t border-dotted border-[#E0E0E0] pt-3 text-center">
        <button className="text-xs font-semibold text-gray-600 hover:underline" onClick={toggleExpanded}>
          {expanded ? "view less ▲" : "view more ▼"}
        </button>
      </div>
    </section>
  );
}

function ColumnStat({
  top,
  bottom,
  className,
}: {
  top: { title: string; value: string };
  bottom: { title: string; value: string };
  className?: string;
}) {
  return (
    <div className={`space-y-4 ${className ?? ""}`}>
      <Metric title={top.title} value={top.value} />
      <Metric title={bottom.title} value={bottom.value} />
    </div>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div>
      <div className="text-sm font-semibold text-gray-500">{title}</div>
      <div className="mt-1 text-5xl font-bold leading-none text-black md:text-[2.35rem]">{value}</div>
    </div>
  );
}

function Stat({ title, value, className }: { title: string; value: string; className?: string }) {
  return (
    <div className={`px-4 py-3 ${className ?? ""}`}>
      <p className="text-xs font-semibold text-gray-500">{title}</p>
      <p className="mt-1 text-2xl font-bold leading-none text-black">{value}</p>
    </div>
  );
}
