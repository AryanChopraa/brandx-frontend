import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useState } from "react";
import { FaInstagram, FaRedditAlien, FaYoutube } from "react-icons/fa";
import type { DemographicsResponse, OverviewResponse } from "../api/types";

const pieColors = ["#2563eb", "#14b8a6", "#f59e0b", "#8b5cf6"];

const toChartArray = (obj: Record<string, number>) => Object.entries(obj).map(([name, value]) => ({ name, value }));

type Props = {
  demographics: DemographicsResponse;
  platformDistribution: OverviewResponse["platformDistribution"];
  totalReach: number;
};

export function DemographicsSection({ demographics, platformDistribution, totalReach }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-lg border border-[#E0E0E0] bg-[#F6F6F6] px-8 pt-6">
      <div className="mb-2 flex items-center justify-between">
        {/* <h2 className="text-base font-semibold text-slate-800">Demographics & Audience Quality</h2> */}
      </div>
      <div className="mb-4 pb-4">
        <div className="mb-3 text-sm font-semibold text-gray-600">Platform response views</div>
        <div className="grid gap-3 md:grid-cols-3">
          {platformDistribution
            .filter((item) => ["youtube", "reddit", "instagram"].includes(item.platform))
            .map((item) => {
              const views = Math.round((totalReach * item.percentage) / 100);
              return (
                <div key={item.platform} className="rounded-md px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.platform === "youtube" ? (
                        <FaYoutube className="text-[24px] text-red-600" />
                      ) : item.platform === "reddit" ? (
                        <FaRedditAlien className="text-[23px] text-orange-500" />
                      ) : (
                        <FaInstagram className="text-[22px] text-pink-500" />
                      )}
                      <span className="text-sm font-semibold text-black">{item.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-500">{item.percentage.toFixed(1)}%</span>
                  </div>
                  <div className="mt-2 text-2xl font-bold text-black">{formatCompact(views)} views</div>
                </div>
              );
            })}
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          expanded ? "max-h-[1200px] pb-2 opacity-100" : "max-h-0 pb-0 opacity-0"
        }`}
      >
        <div className="mt-2 grid gap-4 border border-[#E0E0E0] bg-white p-4 lg:grid-cols-3">
          <ChartCard title="Device Type">
            <PieBlock data={toChartArray(demographics.device)} />
          </ChartCard>
          <ChartCard title="Gender">
            <PieBlock data={toChartArray(demographics.gender)} />
          </ChartCard>
          <ChartCard title="Operating System">
            <ProgressList data={toChartArray(demographics.os)} />
          </ChartCard>
          <ChartCard title="Country wise">
            <ProgressList data={toChartArray(demographics.country)} />
          </ChartCard>
          <ChartCard title="Age group">
            <ProgressList data={toChartArray(demographics.age)} />
          </ChartCard>
          <ChartCard title="Platform Distribution">
            <PieBlock data={platformDistribution.map((x) => ({ name: x.label, value: x.percentage }))} percent />
          </ChartCard>
        </div>
      </div>
      <div className="border-t border-dotted border-[#E0E0E0] py-3 text-center">
        <button className="text-xs font-semibold text-gray-600 hover:underline" onClick={() => setExpanded((v) => !v)}>
          {expanded ? "view less ▲" : "view more ▼"}
        </button>
      </div>
    </section>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-[#F6F6F6] p-4">
      <h3 className="mb-3 text-sm font-semibold text-gray-500">{title}</h3>
      {children}
    </div>
  );
}

function PieBlock({ data, percent }: { data: { name: string; value: number }[]; percent?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-36 w-36">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={32} outerRadius={52} paddingAngle={2}>
              {data.map((_, idx) => (
                <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-1 text-sm font-medium">
        {data.map((item, idx) => (
          <li key={item.name} className="flex items-center gap-2 text-slate-800">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[idx % pieColors.length] }} />
            {item.name} {percent ? `${item.value.toFixed(1)}%` : `${item.value}%`}
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatCompact(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1000)}K`;
  return value.toString();
}

function ProgressList({ data }: { data: { name: string; value: number }[] }) {
  const sorted = [...data].sort((a, b) => b.value - a.value).slice(0, 7);
  const max = sorted[0]?.value ?? 1;

  return (
    <div className="space-y-2">
      {sorted.map((item) => {
        const width = Math.max(2, (item.value / max) * 100);
        return (
          <div key={item.name}>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-gray-700">
              <span>{item.name}</span>
              <span>{item.value.toFixed(1)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gray-200">
              <div className="h-1.5 rounded-full bg-slate-700" style={{ width: `${width}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
