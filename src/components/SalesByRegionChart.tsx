import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { salesByRegion } from '../data/sampleData';

const fmt = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`);

export function SalesByRegionChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={salesByRegion} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
        <XAxis dataKey="region" stroke="#94a3b8" fontSize={11} tickLine={false} />
        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} tickFormatter={fmt} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
          formatter={(v) => fmt(Number(v))}
          cursor={{ fill: 'rgba(99,102,241,0.08)' }}
        />
        <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }} />
        <Bar dataKey="online"    stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
        <Bar dataKey="retail"    stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
        <Bar dataKey="wholesale" stackId="a" fill="#f59e0b" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
