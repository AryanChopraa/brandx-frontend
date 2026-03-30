export type Platform = "youtube" | "reddit" | "twitter" | "instagram";

export type Brand = {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  socialLinks: Record<Platform, string>;
};

export type OverviewResponse = {
  selectedBrandIds: string[];
  stats: {
    totalMentions: number;
    totalReach: number;
    totalEngagement: number;
    postsCount: number;
    subscribersFollowers: number;
    watchTimeMinutes: number;
    sentimentScore: number;
    viewMore: {
      commentsCount: number;
      sharesCount: number;
      savesCount: number;
      subscribersGained: number;
      subscribersLost: number;
    };
  };
  platformDistribution: Array<{ platform: Platform; label: string; percentage: number }>;
};

export type SentimentResponse = {
  overall: { positive: number; neutral: number; negative: number };
  trend: Array<{ day: string; score: number }>;
  platformSentiment: Array<{
    platform: Platform;
    label: string;
    positive: number;
    neutral: number;
    negative: number;
  }>;
};

export type DemographicsResponse = {
  device: Record<string, number>;
  gender: Record<string, number>;
  age: Record<string, number>;
  country: Record<string, number>;
  os: Record<string, number>;
};

export type TopContentItem = {
  id: string;
  title: string;
  thumbnailUrl: string;
  platform: Platform;
  brandName: string;
  brandLogoUrl: string;
  views: number;
  engagement: number;
};

export type MentionItem = {
  id: string;
  text: string;
  brandName: string;
  platform: string;
  sentiment: "positive" | "neutral" | "negative";
  publishedAt: string;
};
