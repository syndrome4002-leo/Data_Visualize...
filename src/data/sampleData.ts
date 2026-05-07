export type RevenuePoint = {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
};

export type MultiYearPoint = {
  month: string;
  '2023': number;
  '2024': number;
  '2025': number;
};

export type TrafficPoint = {
  date: string;
  visitors: number;
  pageviews: number;
  sessions: number;
  bounceRate: number;
};

export type CategorySlice = {
  name: string;
  value: number;
};

export type Product = {
  name: string;
  category: string;
  units: number;
  revenue: number;
  margin: number;
};

export type Kpi = {
  label: string;
  value: string;
  delta: number;
  trend: number[];
};

export type RegionRow = {
  region: string;
  online: number;
  retail: number;
  wholesale: number;
};

export type DeviceSlice = {
  name: string;
  value: number;
  fill: string;
};

export type FunnelStep = {
  step: string;
  users: number;
};

export type SegmentRow = {
  segment: string;
  retention: number;
  ltv: number;
  satisfaction: number;
  growth: number;
  engagement: number;
};

export type HourlyCell = {
  day: string;
  hour: number;
  value: number;
};

export type CohortPoint = {
  week: string;
  W1: number;
  W2: number;
  W3: number;
  W4: number;
};

export type ScatterPoint = {
  campaign: string;
  spend: number;
  conversions: number;
  roi: number;
};

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const revenueByMonth: RevenuePoint[] = [
  { month: 'Jan', revenue: 42000, expenses: 28000, profit: 14000 },
  { month: 'Feb', revenue: 47500, expenses: 30200, profit: 17300 },
  { month: 'Mar', revenue: 51200, expenses: 31000, profit: 20200 },
  { month: 'Apr', revenue: 49800, expenses: 32500, profit: 17300 },
  { month: 'May', revenue: 56400, expenses: 33800, profit: 22600 },
  { month: 'Jun', revenue: 61800, expenses: 35100, profit: 26700 },
  { month: 'Jul', revenue: 65300, expenses: 36400, profit: 28900 },
  { month: 'Aug', revenue: 63100, expenses: 35900, profit: 27200 },
  { month: 'Sep', revenue: 68900, expenses: 37200, profit: 31700 },
  { month: 'Oct', revenue: 72400, expenses: 38500, profit: 33900 },
  { month: 'Nov', revenue: 78200, expenses: 40100, profit: 38100 },
  { month: 'Dec', revenue: 84600, expenses: 42300, profit: 42300 },
];

export const multiYearRevenue: MultiYearPoint[] = months.map((m, i) => ({
  month: m,
  '2023': Math.round(28000 + i * 1800 + Math.sin(i / 2) * 4200),
  '2024': Math.round(36000 + i * 2400 + Math.sin(i / 2 + 0.6) * 5400),
  '2025': Math.round(48000 + i * 3100 + Math.sin(i / 2 + 1.2) * 6500),
}));

export const trafficLast30Days: TrafficPoint[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const base = 1800 + Math.sin(i / 3) * 400 + i * 25;
  const visitors = Math.round(base + (i % 7 === 0 ? 600 : 0));
  const sessions = Math.round(visitors * 1.18);
  return {
    date: `D${day}`,
    visitors,
    pageviews: Math.round(visitors * (2.4 + Math.cos(i / 4) * 0.3)),
    sessions,
    bounceRate: Math.round((38 + Math.sin(i / 5) * 6 + (i % 7 === 0 ? 4 : 0)) * 10) / 10,
  };
});

export const trafficSources: CategorySlice[] = [
  { name: 'Organic Search', value: 4200 },
  { name: 'Direct', value: 2800 },
  { name: 'Social', value: 1900 },
  { name: 'Referral', value: 1100 },
  { name: 'Email', value: 800 },
  { name: 'Paid Ads', value: 1450 },
];

export const topProducts: Product[] = [
  { name: 'Aurora Headphones', category: 'Audio', units: 1240, revenue: 186000, margin: 38 },
  { name: 'Nimbus Smartwatch', category: 'Wearables', units: 980, revenue: 156800, margin: 42 },
  { name: 'Pulse Earbuds', category: 'Audio', units: 1520, revenue: 121600, margin: 31 },
  { name: 'Vector Keyboard', category: 'Accessories', units: 760, revenue: 98800, margin: 45 },
  { name: 'Echo Speaker', category: 'Audio', units: 640, revenue: 76800, margin: 36 },
  { name: 'Photon Camera', category: 'Imaging', units: 410, revenue: 184500, margin: 48 },
  { name: 'Quantum Mouse', category: 'Accessories', units: 1180, revenue: 53100, margin: 52 },
  { name: 'Stellar Monitor', category: 'Displays', units: 320, revenue: 224000, margin: 27 },
];

export const kpis: Kpi[] = [
  {
    label: 'Total Revenue',
    value: '$761K',
    delta: 12.4,
    trend: [42, 47, 51, 49, 56, 61, 65, 63, 68, 72, 78, 84],
  },
  {
    label: 'Active Users',
    value: '48,219',
    delta: 8.7,
    trend: [30, 32, 35, 33, 38, 41, 44, 46, 47, 48, 48, 48],
  },
  {
    label: 'Conversion Rate',
    value: '3.84%',
    delta: -1.2,
    trend: [4.1, 4.0, 3.9, 4.0, 3.95, 3.9, 3.88, 3.86, 3.85, 3.84, 3.84, 3.84],
  },
  {
    label: 'Avg. Order Value',
    value: '$128.40',
    delta: 4.1,
    trend: [115, 117, 119, 120, 121, 123, 124, 125, 126, 127, 128, 128.4],
  },
  {
    label: 'Customer LTV',
    value: '$842',
    delta: 6.3,
    trend: [720, 735, 748, 755, 770, 782, 795, 808, 818, 827, 836, 842],
  },
  {
    label: 'Churn Rate',
    value: '2.1%',
    delta: -0.4,
    trend: [3.1, 2.9, 2.8, 2.7, 2.6, 2.5, 2.4, 2.3, 2.3, 2.2, 2.15, 2.1],
  },
  {
    label: 'NPS Score',
    value: '54',
    delta: 3.0,
    trend: [42, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54],
  },
  {
    label: 'Support Tickets',
    value: '1,284',
    delta: -7.8,
    trend: [1620, 1580, 1540, 1490, 1450, 1420, 1390, 1360, 1330, 1310, 1295, 1284],
  },
];

export const salesByRegion: RegionRow[] = [
  { region: 'North America', online: 184000, retail: 92000, wholesale: 46000 },
  { region: 'Europe',        online: 152000, retail: 78000, wholesale: 38000 },
  { region: 'Asia Pacific',  online: 198000, retail: 64000, wholesale: 52000 },
  { region: 'Latin America', online:  72000, retail: 36000, wholesale: 18000 },
  { region: 'Middle East',   online:  54000, retail: 22000, wholesale: 12000 },
  { region: 'Africa',        online:  31000, retail: 14000, wholesale:  7000 },
];

export const deviceBreakdown: DeviceSlice[] = [
  { name: 'Desktop', value: 48, fill: '#6366f1' },
  { name: 'Mobile',  value: 39, fill: '#22c55e' },
  { name: 'Tablet',  value: 9,  fill: '#f59e0b' },
  { name: 'Other',   value: 4,  fill: '#94a3b8' },
];

export const conversionFunnel: FunnelStep[] = [
  { step: 'Visitors',       users: 100000 },
  { step: 'Product Views',  users:  64000 },
  { step: 'Add to Cart',    users:  28500 },
  { step: 'Checkout',       users:  14200 },
  { step: 'Purchase',       users:   8400 },
];

export const customerSegments: SegmentRow[] = [
  { segment: 'New',         retention: 45, ltv: 60, satisfaction: 70, growth: 90, engagement: 65 },
  { segment: 'Returning',   retention: 75, ltv: 80, satisfaction: 82, growth: 60, engagement: 78 },
  { segment: 'Loyal',       retention: 92, ltv: 95, satisfaction: 90, growth: 40, engagement: 88 },
  { segment: 'At Risk',     retention: 30, ltv: 50, satisfaction: 45, growth: 20, engagement: 35 },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const hourlyTraffic: HourlyCell[] = days.flatMap((d, di) =>
  Array.from({ length: 24 }, (_, h) => {
    const businessHours = h >= 9 && h <= 18 ? 1 : 0.35;
    const weekend = di >= 5 ? 0.7 : 1;
    const peak = h === 12 || h === 20 ? 1.3 : 1;
    const value = Math.round(50 * businessHours * weekend * peak + Math.sin(h / 3 + di) * 12 + 20);
    return { day: d, hour: h, value };
  })
);

export const cohortRetention: CohortPoint[] = [
  { week: 'Wk 1', W1: 100, W2: 72, W3: 58, W4: 49 },
  { week: 'Wk 2', W1: 100, W2: 75, W3: 61, W4: 52 },
  { week: 'Wk 3', W1: 100, W2: 78, W3: 64, W4: 55 },
  { week: 'Wk 4', W1: 100, W2: 80, W3: 67, W4: 58 },
  { week: 'Wk 5', W1: 100, W2: 82, W3: 70, W4: 61 },
  { week: 'Wk 6', W1: 100, W2: 84, W3: 72, W4: 63 },
];

export const campaignPerformance: ScatterPoint[] = [
  { campaign: 'Spring Sale',   spend:  4200, conversions: 320, roi: 2.8 },
  { campaign: 'Summer Push',   spend:  6800, conversions: 510, roi: 3.1 },
  { campaign: 'Back to School', spend: 5400, conversions: 380, roi: 2.4 },
  { campaign: 'Black Friday',  spend: 12400, conversions: 1180, roi: 4.6 },
  { campaign: 'Cyber Monday',  spend:  9800, conversions:  920, roi: 4.2 },
  { campaign: 'Holiday',       spend: 11200, conversions:  990, roi: 3.8 },
  { campaign: 'New Year',      spend:  3600, conversions:  240, roi: 2.1 },
  { campaign: 'Valentine\'s',  spend:  2900, conversions:  210, roi: 2.5 },
  { campaign: 'Influencer A',  spend:  5100, conversions:  470, roi: 3.4 },
  { campaign: 'Influencer B',  spend:  3800, conversions:  290, roi: 2.7 },
  { campaign: 'Retargeting',   spend:  7200, conversions:  680, roi: 3.9 },
  { campaign: 'Brand Awareness', spend: 8400, conversions: 410, roi: 1.9 },
];
