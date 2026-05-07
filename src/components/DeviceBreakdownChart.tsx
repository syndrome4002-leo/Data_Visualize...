import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { useState } from 'react';
import { deviceBreakdown } from '../data/sampleData';

export function DeviceBreakdownChart() {
  const [activeIdx, setActiveIdx] = useState<number | undefined>(undefined);
  const total = deviceBreakdown.reduce((s, d) => s + d.value, 0);
  const active = activeIdx !== undefined ? deviceBreakdown[activeIdx] : null;

  return (
    <div className="device-chart">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <defs>
            {deviceBreakdown.map((d, i) => (
              <linearGradient key={i} id={`devGrad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={d.fill} stopOpacity={1} />
                <stop offset="100%" stopColor={d.fill} stopOpacity={0.7} />
              </linearGradient>
            ))}
          </defs>

          <Pie
            data={deviceBreakdown}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={108}
            paddingAngle={3}
            stroke="none"
            startAngle={90}
            endAngle={-270}
            onMouseEnter={(_, i) => setActiveIdx(i)}
            onMouseLeave={() => setActiveIdx(undefined)}
            isAnimationActive={false}
          >
            {deviceBreakdown.map((_, i) => (
              <Cell
                key={i}
                fill={`url(#devGrad-${i})`}
                stroke={activeIdx === i ? '#f1f5f9' : 'transparent'}
                strokeWidth={activeIdx === i ? 2 : 0}
              />
            ))}
          </Pie>

          <Tooltip
            cursor={false}
            content={({ active: tooltipActive, payload }) => {
              if (!tooltipActive || !payload || !payload.length) return null;
              const d = payload[0].payload as { name: string; value: number };
              return (
                <div className="custom-tooltip">
                  <div className="tt-name">{d.name}</div>
                  <div className="tt-value">{d.value}% of sessions</div>
                </div>
              );
            }}
          />

          <Legend
            iconType="circle"
            iconSize={9}
            layout="vertical"
            verticalAlign="middle"
            align="right"
            wrapperStyle={{ color: '#cbd5e1', fontSize: 12, paddingLeft: 12 }}
            formatter={(value, _, idx) => {
              const item = deviceBreakdown[idx as number];
              return (
                <span style={{ color: '#cbd5e1' }}>
                  {value}{' '}
                  <span style={{ color: '#64748b', marginLeft: 4 }}>{item?.value}%</span>
                </span>
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="device-center">
        <div className="device-center-label">
          {active ? active.name : 'Total'}
        </div>
        <div className="device-center-value">
          {active ? `${active.value}%` : `${total}%`}
        </div>
        <div className="device-center-sub">
          {active ? 'of sessions' : 'sessions tracked'}
        </div>
      </div>
    </div>
  );
}
