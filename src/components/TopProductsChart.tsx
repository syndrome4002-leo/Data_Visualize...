import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { topProducts } from '../data/sampleData';

const formatCurrency = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`;

export function TopProductsChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={topProducts}
        layout="vertical"
        margin={{ top: 10, right: 16, left: 24, bottom: 0 }}
      >
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" stroke="#94a3b8" fontSize={12} tickFormatter={formatCurrency} />
        <YAxis
          type="category"
          dataKey="name"
          stroke="#94a3b8"
          fontSize={12}
          tickLine={false}
          width={130}
        />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
          formatter={(v) => formatCurrency(Number(v))}
        />
        <Bar dataKey="revenue" fill="#6366f1" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
