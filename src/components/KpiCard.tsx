import { LineChart, Line, ResponsiveContainer } from 'recharts';
import type { Kpi } from '../data/sampleData';

type Props = { kpi: Kpi };

export function KpiCard({ kpi }: Props) {
  const positive = kpi.delta >= 0;
  const data = kpi.trend.map((v, i) => ({ i, v }));
  const stroke = positive ? '#22c55e' : '#ef4444';

  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-label">{kpi.label}</span>
        <span className={`kpi-delta ${positive ? 'pos' : 'neg'}`}>
          {positive ? '+' : ''}
          {kpi.delta.toFixed(1)}%
        </span>
      </div>
      <div className="kpi-value">{kpi.value}</div>
      <div className="kpi-spark">
        <ResponsiveContainer width="100%" height={48}>
          <LineChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={stroke}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
