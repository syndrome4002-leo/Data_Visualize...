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
import { trafficLast30Days } from '../data/sampleData';

export function TrafficChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={trafficLast30Days} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          stroke="#94a3b8"
          fontSize={11}
          tickLine={false}
          interval={4}
        />
        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
        />
        <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }} />
        <Line
          type="monotone"
          dataKey="visitors"
          name="Visitors"
          stroke="#38bdf8"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="pageviews"
          name="Pageviews"
          stroke="#f59e0b"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
