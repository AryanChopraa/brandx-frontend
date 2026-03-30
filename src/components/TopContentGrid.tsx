import type { TopContentItem } from "../api/types";
import { FaInstagram, FaRedditAlien, FaXTwitter, FaYoutube } from "react-icons/fa6";

const fmt = (n: number) => n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}K`;
const duration = (views: number) => `${Math.max(18, Math.round((views % 310) / 6))}s`;
const socialPool = ["#meme", "#viral", "#ugc", "#campaign", "#brand", "#trend"];

const iconForPlatform = (platform: TopContentItem["platform"]) => {
  if (platform === "youtube") return <FaYoutube className="text-red-600" />;
  if (platform === "reddit") return <FaRedditAlien className="text-orange-500" />;
  if (platform === "instagram") return <FaInstagram className="text-pink-500" />;
  return <FaXTwitter className="text-black" />;
};

const randomSocials = (id: string) => {
  const seed = id.charCodeAt(id.length - 1) || 1;
  return [socialPool[seed % socialPool.length], socialPool[(seed + 2) % socialPool.length]];
};

export function TopContentGrid({ items }: { items: TopContentItem[] }) {
  return (
    <section className="px-1 py-2">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xl font-bold text-black">Top Performing Posts</h3>
        <span className="text-sm text-gray-600 underline">view all →</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <article key={item.id} className="h-full overflow-hidden rounded-lg border border-[#E0E0E0]">
            <div className="bg-[#F6F6F6] p-3">
              <img src={item.thumbnailUrl} alt={item.title} className="h-40 w-full rounded-lg border border-[#E0E0E0] object-cover" />
              <div className="px-2 pt-4">
                <p className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <img
                    src={item.brandLogoUrl}
                    alt={item.brandName}
                    className="h-5 w-5 rounded-full border border-gray-200 object-cover"
                  />
                  {item.brandName}
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-gray-600">
                  {iconForPlatform(item.platform)}
                  <span className="capitalize">{item.platform}</span>
                  {randomSocials(item.id).map((tag) => (
                    <span key={tag} className="rounded bg-gray-200 px-1.5 py-0.5 text-[10px]">
                      {tag}
                    </span>
                  ))}
                </p>
                <h4 className="mt-2 line-clamp-2 h-12 text-[22px] font-bold leading-6 text-black">{item.title}</h4>
              </div>
            </div>
            <div className="border-t border-[#E0E0E0] bg-white px-2 pb-3 pt-2">
              <div className="grid grid-cols-4 gap-1">
                <div className="text-center text-[10px] text-gray-500">Total Views</div>
                <div className="text-center text-[10px] text-gray-500">Total Likes</div>
                <div className="text-center text-[10px] text-gray-500">Total Comments</div>
                <div className="text-center text-[10px] text-gray-500">Duration</div>
              </div>
              <div className="grid grid-cols-4 gap-1">
                <div className="text-center text-base font-bold text-gray-900">{fmt(item.views)}</div>
                <div className="text-center text-base font-bold text-gray-900">{fmt(Math.round(item.engagement * 0.64))}</div>
                <div className="text-center text-base font-bold text-gray-900">{fmt(Math.round(item.engagement * 0.19))}</div>
                <div className="text-center text-base font-bold text-gray-900">{duration(item.views)}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
