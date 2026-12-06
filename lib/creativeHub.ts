// Snapshot of the Creative Hub app (creative-hub-lemon.vercel.app, Supabase project "creative-hub").
// Pulled 2026-12-06 from content_items (calendar) and ads + ad_metrics_daily (tracker).
// Ad metrics are stored per day × age × gender, so spend/impressions/clicks/engagements are summed
// across those rows; reach is not additive across days and is intentionally left out.

export const snapshotDate = "2026-12-06";
export const calendarMonth = { year: 2026, month: 11 }; // November 2026

export type CalendarPost = { date: string; platforms: ("facebook" | "instagram")[]; format: "post" };

// 14 published items = 7 posting days, each posted to Facebook and Instagram
export const calendarPosts: CalendarPost[] = [
  { date: "2026-11-04", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-06", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-11", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-13", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-18", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-20", platforms: ["facebook", "instagram"], format: "post" },
  { date: "2026-11-25", platforms: ["facebook", "instagram"], format: "post" },
];

export type BoostedPost = {
  post: string;
  start: string;
  end: string;
  objective: "traffic" | "video_views";
  spend: number;
  impressions: number;
  clicks: number;
  engagements: number;
  videoViews: number;
};

// Facebook boosted posts (one ad each), November 2026
export const boostedPosts: BoostedPost[] = [
  { post: "เมื่อก่อนแม่เป็นคนดูแลเรา", start: "2026-11-04", end: "2026-11-08", objective: "traffic", spend: 393.98, impressions: 6391, clicks: 0, engagements: 786, videoViews: 0 },
  { post: "❤️ ความรักของพ่อ…อาจไม่ได้อยู่ในคำพูดเสมอไป", start: "2026-11-06", end: "2026-11-10", objective: "traffic", spend: 399.79, impressions: 20816, clicks: 504, engagements: 580, videoViews: 0 },
  { post: "เริ่มต้นวันดี ๆ ด้วยการใส่ใจตัวเอง ✨", start: "2026-11-16", end: "2026-11-20", objective: "traffic", spend: 399.61, impressions: 5524, clicks: 30, engagements: 558, videoViews: 0 },
  { post: "💙 ความรัก…คือสิ่งดี ๆ ที่ส่งต่อได้ในทุกวัน", start: "2026-11-18", end: "2026-11-22", objective: "traffic", spend: 399.03, impressions: 30368, clicks: 405, engagements: 425, videoViews: 0 },
  { post: "เช้า กลางวัน หรือก่อนนอน ก็สามารถดื่มนมแพะได้ 🐐✨", start: "2026-11-20", end: "2026-11-23", objective: "traffic", spend: 364.89, impressions: 14268, clicks: 9, engagements: 6192, videoViews: 13832 },
  { post: "ใส่ใจคนที่เรารัก...", start: "2026-11-25", end: "2026-11-29", objective: "video_views", spend: 399.93, impressions: 26020, clicks: 431, engagements: 0, videoViews: 0 },
];

// Impressions by age group and gender (all boosted posts combined)
export const audience: { age: string; female: number; male: number; other: number }[] = [
  { age: "25-34", female: 8670, male: 7532, other: 87 },
  { age: "35-44", female: 5811, male: 4378, other: 37 },
  { age: "45-54", female: 10949, male: 5942, other: 36 },
  { age: "55-64", female: 21088, male: 9951, other: 36 },
  { age: "65+", female: 19535, male: 9291, other: 44 },
];

export const totals = boostedPosts.reduce(
  (t, p) => ({
    spend: t.spend + p.spend,
    impressions: t.impressions + p.impressions,
    clicks: t.clicks + p.clicks,
    engagements: t.engagements + p.engagements,
    videoViews: t.videoViews + p.videoViews,
  }),
  { spend: 0, impressions: 0, clicks: 0, engagements: 0, videoViews: 0 },
);
