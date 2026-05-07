import './App.css';
import { KpiCard } from './components/KpiCard';
import { RevenueChart } from './components/RevenueChart';
import { MultiYearChart } from './components/MultiYearChart';
import { TrafficChart } from './components/TrafficChart';
import { TrafficSourcesChart } from './components/TrafficSourcesChart';
import { TopProductsChart } from './components/TopProductsChart';
import { SalesByRegionChart } from './components/SalesByRegionChart';
import { DeviceBreakdownChart } from './components/DeviceBreakdownChart';
import { ConversionFunnel } from './components/ConversionFunnel';
import { CustomerSegmentsChart } from './components/CustomerSegmentsChart';
import { HourlyHeatmap } from './components/HourlyHeatmap';
import { CohortChart } from './components/CohortChart';
import { CampaignScatterChart } from './components/CampaignScatterChart';
import { ProductsTable } from './components/ProductsTable';
import { kpis } from './data/sampleData';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Analytics Dashboard</h1>
          <p className="subtitle">Sample data &middot; updated just now</p>
        </div>
        <div className="header-actions">
          <span className="badge">Live</span>
        </div>
      </header>

      <section className="kpi-grid">
        {kpis.map((k) => (
          <KpiCard key={k.label} kpi={k} />
        ))}
      </section>

      <section className="card chart-card">
        <div className="card-header">
          <h2>Revenue & Profit</h2>
          <span className="muted">Last 12 months</span>
        </div>
        <RevenueChart />
      </section>

      <section className="charts-row charts-2-1">
        <div className="card chart-card">
          <div className="card-header">
            <h2>Traffic</h2>
            <span className="muted">Last 30 days</span>
          </div>
          <TrafficChart />
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h2>Traffic Sources</h2>
            <span className="muted">This month</span>
          </div>
          <TrafficSourcesChart />
        </div>
      </section>

      <section className="charts-row charts-1-1">
        <div className="card chart-card">
          <div className="card-header">
            <h2>Revenue by Year</h2>
            <span className="muted">2023 vs 2024 vs 2025</span>
          </div>
          <MultiYearChart />
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h2>Sales by Region</h2>
            <span className="muted">Online &middot; Retail &middot; Wholesale</span>
          </div>
          <SalesByRegionChart />
        </div>
      </section>

      <section className="charts-row charts-1-1-1">
        <div className="card chart-card">
          <div className="card-header">
            <h2>Conversion Funnel</h2>
            <span className="muted">Last 30 days</span>
          </div>
          <ConversionFunnel />
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h2>Devices</h2>
            <span className="muted">% of sessions</span>
          </div>
          <DeviceBreakdownChart />
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h2>Customer Segments</h2>
            <span className="muted">Multi-metric</span>
          </div>
          <CustomerSegmentsChart />
        </div>
      </section>

      <section className="card chart-card">
        <div className="card-header">
          <h2>Hourly Sessions</h2>
          <span className="muted">By day of week &times; hour</span>
        </div>
        <HourlyHeatmap />
      </section>

      <section className="charts-row charts-1-1">
        <div className="card chart-card">
          <div className="card-header">
            <h2>Cohort Retention</h2>
            <span className="muted">% remaining each week</span>
          </div>
          <CohortChart />
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h2>Campaign Performance</h2>
            <span className="muted">Spend &rarr; Conversions (size = ROI)</span>
          </div>
          <CampaignScatterChart />
        </div>
      </section>

      <section className="card chart-card">
        <div className="card-header">
          <h2>Top Products by Revenue</h2>
          <span className="muted">Year to date</span>
        </div>
        <TopProductsChart />
      </section>

      <section className="card chart-card">
        <div className="card-header">
          <h2>Product Performance</h2>
          <span className="muted">All products</span>
        </div>
        <ProductsTable />
      </section>

      <footer className="app-footer">
        Built with React, TypeScript &amp; Recharts
      </footer>
    </div>
  );
}

export default App;
