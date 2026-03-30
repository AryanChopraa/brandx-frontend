import type {
  Brand,
  DemographicsResponse,
  MentionItem,
  OverviewResponse,
  SentimentResponse,
  TopContentItem,
} from "./types";

const API_BASE = "http://localhost:4000/api";

const query = (brandIds: string[]) => {
  if (!brandIds.length) return "";
  return `?brandIds=${encodeURIComponent(brandIds.join(","))}`;
};

export const api = {
  getBrands: async (): Promise<Brand[]> => {
    const res = await fetch(`${API_BASE}/brands`);
    return res.json();
  },
  createBrand: async (payload: Omit<Brand, "id">): Promise<Brand> => {
    const res = await fetch(`${API_BASE}/brands`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  deleteBrand: async (brandId: string): Promise<void> => {
    await fetch(`${API_BASE}/brands/${brandId}`, { method: "DELETE" });
  },
  getOverview: async (brandIds: string[]): Promise<OverviewResponse> => {
    const res = await fetch(`${API_BASE}/dashboard/overview${query(brandIds)}`);
    return res.json();
  },
  getDemographics: async (brandIds: string[]): Promise<DemographicsResponse> => {
    const res = await fetch(`${API_BASE}/dashboard/demographics${query(brandIds)}`);
    return res.json();
  },
  getSentiment: async (brandIds: string[]): Promise<SentimentResponse> => {
    const res = await fetch(`${API_BASE}/dashboard/sentiment${query(brandIds)}`);
    return res.json();
  },
  getTopContent: async (brandIds: string[]): Promise<TopContentItem[]> => {
    const res = await fetch(`${API_BASE}/dashboard/top-content${query(brandIds)}`);
    return res.json();
  },
  getMentions: async (brandIds: string[]): Promise<MentionItem[]> => {
    const res = await fetch(`${API_BASE}/dashboard/mentions${query(brandIds)}`);
    return res.json();
  },
};
