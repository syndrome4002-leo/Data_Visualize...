import { topProducts } from '../data/sampleData';

const fmt = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`);

export function ProductsTable() {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th className="num">Units</th>
            <th className="num">Revenue</th>
            <th className="num">Margin</th>
          </tr>
        </thead>
        <tbody>
          {topProducts.map((p) => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td>
                <span className="chip">{p.category}</span>
              </td>
              <td className="num">{p.units.toLocaleString()}</td>
              <td className="num">{fmt(p.revenue)}</td>
              <td className="num">
                <span className={`chip ${p.margin >= 40 ? 'chip-pos' : ''}`}>{p.margin}%</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
