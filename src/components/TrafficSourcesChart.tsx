import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { trafficSources } from '../data/sampleData';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#38bdf8'];

export function TrafficSourcesChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid #1f2937',
            borderRadius: 8,
            color: '#e2e8f0',
          }}
        />
        <Legend
          verticalAlign="bottom"
          wrapperStyle={{ color: '#cbd5e1', fontSize: 12 }}
        />
        <Pie
          data={trafficSources}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="45%"
          innerRadius={55}
          outerRadius={90}
          paddingAngle={2}
        >
          {trafficSources.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="#0f172a" strokeWidth={2} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
