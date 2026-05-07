import { hourlyTraffic } from '../data/sampleData';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = Array.from({ length: 24 }, (_, h) => h);

function colorFor(value: number, max: number) {
  const t = Math.min(1, value / max);
  const r = Math.round(15 + t * 84);
  const g = Math.round(23 + t * 79);
  const b = Math.round(42 + t * 213);
  return `rgb(${r},${g},${b})`;
}

export function HourlyHeatmap() {
  const max = Math.max(...hourlyTraffic.map((c) => c.value));
  const byKey = new Map(hourlyTraffic.map((c) => [`${c.day}-${c.hour}`, c.value]));

  return (
    <div className="heatmap">
      <div className="heatmap-row heatmap-header">
        <div className="heatmap-label" />
        {hours.map((h) => (
          <div key={h} className="heatmap-hour">
            {h % 3 === 0 ? h : ''}
          </div>
        ))}
      </div>
      {days.map((d) => (
        <div key={d} className="heatmap-row">
          <div className="heatmap-label">{d}</div>
          {hours.map((h) => {
            const v = byKey.get(`${d}-${h}`) ?? 0;
            return (
              <div
                key={h}
                className="heatmap-cell"
                style={{ background: colorFor(v, max) }}
                title={`${d} ${h}:00 — ${v} sessions`}
              />
            );
          })}
        </div>
      ))}
      <div className="heatmap-legend">
        <span>low</span>
        <div
          className="heatmap-legend-bar"
          style={{
            background: `linear-gradient(90deg, ${colorFor(0, max)} 0%, ${colorFor(max, max)} 100%)`,
          }}
        />
        <span>high</span>
      </div>
    </div>
  );
}
