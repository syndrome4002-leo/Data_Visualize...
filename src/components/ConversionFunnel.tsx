import { conversionFunnel } from '../data/sampleData';

const colors = ['#6366f1', '#5b8def', '#38bdf8', '#22c55e', '#f59e0b'];

export function ConversionFunnel() {
  const max = conversionFunnel[0].users;
  return (
    <div className="funnel">
      {conversionFunnel.map((row, i) => {
        const widthPct = (row.users / max) * 100;
        const conv = i === 0 ? 100 : (row.users / max) * 100;
        const dropoff =
          i === 0 ? 0 : ((conversionFunnel[i - 1].users - row.users) / conversionFunnel[i - 1].users) * 100;
        return (
          <div key={row.step} className="funnel-row">
            <div className="funnel-step">
              <span className="funnel-label">{row.step}</span>
              <span className="funnel-meta">
                {row.users.toLocaleString()} &middot; {conv.toFixed(1)}%
                {i > 0 && (
                  <span className="funnel-drop"> -{dropoff.toFixed(1)}%</span>
                )}
              </span>
            </div>
            <div className="funnel-track">
              <div
                className="funnel-bar"
                style={{
                  width: `${widthPct}%`,
                  background: `linear-gradient(90deg, ${colors[i]} 0%, ${colors[i]}aa 100%)`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
