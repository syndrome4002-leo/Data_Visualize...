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
import { cohortRetention } from '../data/sampleData';

export function CohortChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={cohortRetention} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
        <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} />
        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
          formatter={(v) => `${v}%`}
          cursor={{ fill: 'rgba(99,102,241,0.08)' }}
        />
        <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }} />
        <Bar dataKey="W1" fill="#6366f1" radius={[4, 4, 0, 0]} />
        <Bar dataKey="W2" fill="#38bdf8" radius={[4, 4, 0, 0]} />
        <Bar dataKey="W3" fill="#22c55e" radius={[4, 4, 0, 0]} />
        <Bar dataKey="W4" fill="#f59e0b" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
