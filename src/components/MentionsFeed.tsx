import type { MentionItem } from "../api/types";

export function MentionsFeed({ mentions }: { mentions: MentionItem[] }) {
  const badge = (s: MentionItem["sentiment"]) => {
    if (s === "positive") return "bg-green-100 text-green-700";
    if (s === "negative") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  const sentimentCounts = mentions.reduce(
    (acc, item) => {
      acc[item.sentiment] += 1;
      return acc;
    },
    { positive: 0, neutral: 0, negative: 0 } as Record<MentionItem["sentiment"], number>,
  );
  const total = mentions.length || 1;
  const sentimentRows = [
    { key: "positive", label: "positive", color: "bg-green-500", value: Math.round((sentimentCounts.positive / total) * 100) },
    { key: "neutral", label: "neutral", color: "bg-yellow-500", value: Math.round((sentimentCounts.neutral / total) * 100) },
    { key: "negative", label: "negative", color: "bg-red-500", value: Math.round((sentimentCounts.negative / total) * 100) },
  ];

  return (
    <section className="w-full">
      <div className="rounded-lg bg-[#F6F6F6] p-6">
        <h1 className="mb-1 text-xl font-semibold">Mention analysis</h1>
        <p className="mb-6 text-sm font-semibold text-gray-500">Based on recent brand mentions</p>
        <div className="rounded-lg bg-[#EFEFEF] p-6">
          <h2 className="mb-3 text-lg font-semibold">Sentiment analysis</h2>
          <div className="mb-5 space-y-3 rounded-md bg-[#F6F6F6] p-4">
            {sentimentRows.map((row) => (
              <div key={row.key}>
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-gray-700">
                  <span className="capitalize">{row.label}</span>
                  <span>{row.value}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-300">
                  <div className={`h-2 rounded-full ${row.color}`} style={{ width: `${row.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <h2 className="mb-1 text-lg font-semibold">Recent mentions feed</h2>
          <p className="mb-4 text-sm text-gray-500 font-semibold">{mentions.length.toLocaleString()} mentions</p>
          <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2">
            {mentions.map((item) => (
              <div key={item.id} className="flex items-center justify-between space-x-3 rounded p-3 bg-[#F6F6F6]">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded bg-gray-300 flex items-center justify-center text-xs font-bold text-gray-700">
                    {item.brandName.slice(0, 1)}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 text-sm font-semibold text-gray-700">{item.text}</div>
                    <div className="text-[11px] text-gray-500 flex items-center gap-2">
                      <span className="font-semibold text-black">{item.brandName}</span>
                      <span>•</span>
                      <span>{item.platform}</span>
                      <span>•</span>
                      <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <span className={`rounded px-2 py-1 text-[11px] font-semibold capitalize ${badge(item.sentiment)}`}>
                  {item.sentiment}
                </span>
              </div>
            ))}
            {!mentions.length ? (
              <div className="rounded bg-[#F6F6F6] p-6 text-center text-sm text-gray-500">No mentions available</div>
            ) : null}
          </div>
          <div className="mt-4 text-right">
            <span className="text-sm underline text-gray-600">view all →</span>
          </div>
        </div>
      </div>
    </section>
  );
}
