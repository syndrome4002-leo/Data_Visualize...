import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { multiYearRevenue } from '../data/sampleData';

const fmt = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`);

export function MultiYearChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={multiYearRevenue} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
        <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} tickFormatter={fmt} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
          formatter={(v) => fmt(Number(v))}
        />
        <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }} />
        <Line type="monotone" dataKey="2023" stroke="#64748b" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="2024" stroke="#38bdf8" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="2025" stroke="#6366f1" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
