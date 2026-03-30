import { useEffect, useMemo, useState } from "react";
import { api } from "./api/client";
import type {
  Brand,
  DemographicsResponse,
  MentionItem,
  OverviewResponse,
  TopContentItem,
} from "./api/types";
import { BrandModal } from "./components/BrandModal";
import { BrandMultiSelect } from "./components/BrandMultiSelect";
import { DateRangeFilter } from "./components/DateRangeFilter";
import { DemographicsSection } from "./components/DemographicsSection";
import { MentionsFeed } from "./components/MentionsFeed";
import { TopContentGrid } from "./components/TopContentGrid";

const emptyOverview: OverviewResponse = {
  selectedBrandIds: [],
  stats: {
    totalMentions: 0,
    totalReach: 0,
    totalEngagement: 0,
    postsCount: 0,
    subscribersFollowers: 0,
    watchTimeMinutes: 0,
    sentimentScore: 0,
    viewMore: { commentsCount: 0, sharesCount: 0, savesCount: 0, subscribersGained: 0, subscribersLost: 0 },
  },
  platformDistribution: [],
};

const emptyDemo: DemographicsResponse = { device: {}, gender: {}, age: {}, country: {}, os: {} };

function App() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrandIds, setSelectedBrandIds] = useState<string[]>([]);
  const [overview, setOverview] = useState<OverviewResponse>(emptyOverview);
  const [demographics, setDemographics] = useState<DemographicsResponse>(emptyDemo);
  const [topContent, setTopContent] = useState<TopContentItem[]>([]);
  const [mentions, setMentions] = useState<MentionItem[]>([]);
  const [showModal, setShowModal] = useState(false);

  const effectiveBrandIds = useMemo(() => {
    if (!selectedBrandIds.length || selectedBrandIds.length === brands.length) return [];
    return selectedBrandIds;
  }, [selectedBrandIds, brands.length]);

  const load = async (brandIds: string[]) => {
    const [o, d, t, m] = await Promise.all([
      api.getOverview(brandIds),
      api.getDemographics(brandIds),
      api.getTopContent(brandIds),
      api.getMentions(brandIds),
    ]);
    setOverview(o);
    setDemographics(d);
    setTopContent(t);
    setMentions(m);
  };

  useEffect(() => {
    const init = async () => {
      const list = await api.getBrands();
      setBrands(list);
      await load([]);
    };
    void init();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load(effectiveBrandIds);
  }, [effectiveBrandIds]);

  return (
    <main className="mx-auto max-w-[1450px] bg-white px-6 py-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 text-4xl font-bold text-black">BrandX Dashboard</h1>
          <p className="mt-1 text-sm font-semibold text-gray-500">summarized brand statistics</p>
        </div>
        <div className="flex items-center gap-3">
          <BrandMultiSelect
            brands={brands}
            selected={selectedBrandIds}
            onToggle={(brandId) => {
              setSelectedBrandIds((prev) => {
                if (!prev.length) {
                  const allIds = brands.map((b) => b.id);
                  return allIds.filter((id) => id !== brandId);
                }
                return prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId];
              });
            }}
            onDelete={async (brandId) => {
              await api.deleteBrand(brandId);
              const nextBrands = await api.getBrands();
              setBrands(nextBrands);
              setSelectedBrandIds((prev) => prev.filter((id) => id !== brandId));
              await load(effectiveBrandIds.filter((id) => id !== brandId));
            }}
          />
          <DateRangeFilter />
          <button className="rounded-md bg-black px-4 py-2 text-xs font-semibold text-white" onClick={() => setShowModal(true)}>
            + Add new brand
          </button>
        </div>
      </header>

      <div className="space-y-7">
        <DemographicsSection
          demographics={demographics}
          platformDistribution={overview.platformDistribution}
          totalReach={overview.stats.totalReach}
        />
        <TopContentGrid items={topContent} />
        <MentionsFeed mentions={mentions} />
      </div>

      <BrandModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onCreate={async (payload) => {
          await api.createBrand(payload);
          const list = await api.getBrands();
          setBrands(list);
        }}
      />
    </main>
  );
}

export default App;
