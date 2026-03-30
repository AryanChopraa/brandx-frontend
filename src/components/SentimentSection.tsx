import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SentimentResponse } from "../api/types";

const sentimentColors = ["#16a34a", "#94a3b8", "#ef4444"];

type Props = { data: SentimentResponse };

export function SentimentSection({ data }: Props) {
  const donut = [
    { name: "Positive", value: data.overall.positive },
    { name: "Neutral", value: data.overall.neutral },
    { name: "Negative", value: data.overall.negative },
  ];

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="text-sm font-semibold text-slate-700">Overall Sentiment</h3>
        <p className="mt-1 text-4xl font-bold text-slate-900">{data.overall.positive}%</p>
        <div className="mt-4 h-40">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={donut} dataKey="value" innerRadius={38} outerRadius={58}>
                {donut.map((_, idx) => (
                  <Cell key={idx} fill={sentimentColors[idx]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">Sentiment Trend</h3>
        <div className="h-48">
          <ResponsiveContainer>
            <LineChart data={data.trend}>
              <XAxis dataKey="day" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">Sentiment by Platform</h3>
        <div className="h-48">
          <ResponsiveContainer>
            <BarChart data={data.platformSentiment}>
              <XAxis dataKey="label" hide />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="positive" fill="#16a34a" />
              <Bar dataKey="neutral" fill="#94a3b8" />
              <Bar dataKey="negative" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
