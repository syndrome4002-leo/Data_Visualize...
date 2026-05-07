import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend,
  Tooltip,
} from 'recharts';
import { customerSegments } from '../data/sampleData';

const axes = ['retention', 'ltv', 'satisfaction', 'growth', 'engagement'] as const;

const data = axes.map((axis) => {
  const row: Record<string, string | number> = { metric: axis };
  customerSegments.forEach((seg) => {
    row[seg.segment] = seg[axis];
  });
  return row;
});

const colors: Record<string, string> = {
  New: '#38bdf8',
  Returning: '#6366f1',
  Loyal: '#22c55e',
  'At Risk': '#f87171',
};

export function CustomerSegmentsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="#1f2937" />
        <PolarAngleAxis dataKey="metric" stroke="#94a3b8" tick={{ fontSize: 11 }} />
        <PolarRadiusAxis stroke="#1f2937" tick={{ fill: '#475569', fontSize: 10 }} angle={30} />
        {customerSegments.map((seg) => (
          <Radar
            key={seg.segment}
            name={seg.segment}
            dataKey={seg.segment}
            stroke={colors[seg.segment]}
            fill={colors[seg.segment]}
            fillOpacity={0.18}
          />
        ))}
        <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
