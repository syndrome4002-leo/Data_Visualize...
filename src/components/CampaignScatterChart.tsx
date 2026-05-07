import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { campaignPerformance } from '../data/sampleData';

const fmt = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`);

export function CampaignScatterChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="spend"
          name="Spend"
          stroke="#94a3b8"
          fontSize={12}
          tickFormatter={fmt}
          label={{ value: 'Ad Spend', position: 'insideBottom', offset: -2, fill: '#94a3b8', fontSize: 11 }}
        />
        <YAxis
          type="number"
          dataKey="conversions"
          name="Conversions"
          stroke="#94a3b8"
          fontSize={12}
          label={{ value: 'Conversions', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
        />
        <ZAxis type="number" dataKey="roi" range={[60, 400]} name="ROI" />
        <Tooltip
          cursor={{ strokeDasharray: '3 3', stroke: '#475569' }}
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
          content={({ active, payload }) => {
            if (!active || !payload || !payload.length) return null;
            const d = payload[0].payload as { campaign: string; spend: number; conversions: number; roi: number };
            return (
              <div style={{
                background: '#0f172a',
                border: '1px solid #1f2937',
                borderRadius: 8,
                padding: '8px 10px',
                color: '#e2e8f0',
                fontSize: 12,
              }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.campaign}</div>
                <div>Spend: {fmt(d.spend)}</div>
                <div>Conversions: {d.conversions.toLocaleString()}</div>
                <div>ROI: {d.roi.toFixed(1)}x</div>
              </div>
            );
          }}
        />
        <Scatter data={campaignPerformance} fill="#6366f1" fillOpacity={0.7} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
