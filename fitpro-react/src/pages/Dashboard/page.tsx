import { useEffect, useRef, useState } from 'react';

/* ── Types ── */
type ChartType = 'bar' | 'line' | 'doughnut';

interface StockRow {
  id: string;
  name: string;
  category: string;
  qty: number;
  price: string;
  updated: string;
  status: 'in' | 'low' | 'out';
}

const INITIAL_ROWS: StockRow[] = [
  { id: '001', name: 'Dumbbells Set (5–50 kg)', category: 'Weights',     qty: 30, price: '$420',   updated: '2026-05-07', status: 'in'  },
  { id: '002', name: 'Resistance Bands Pack',   category: 'Accessories', qty: 8,  price: '$35',    updated: '2026-05-06', status: 'low' },
  { id: '003', name: 'Treadmill Pro X500',       category: 'Cardio',      qty: 5,  price: '$2,100', updated: '2026-05-05', status: 'in'  },
  { id: '004', name: 'Yoga Mat Premium',         category: 'Accessories', qty: 0,  price: '$28',    updated: '2026-05-04', status: 'out' },
  { id: '005', name: 'Pull-Up Bar (Wall Mount)', category: 'Strength',    qty: 14, price: '$95',    updated: '2026-05-03', status: 'in'  },
  { id: '006', name: 'Kettlebell 20 kg',         category: 'Weights',     qty: 3,  price: '$60',    updated: '2026-05-01', status: 'low' },
];

/* ── Chart helpers ── */
const LABELS     = ['Weights', 'Cardio', 'Strength', 'Accessories', 'Recovery', 'Nutrition'];
const STOCK_QTY  = [65, 42, 38, 55, 28, 20];
const STOCK_VAL  = [120, 180, 55, 32, 18, 10]; // divided by 100 for display
const PALETTE    = [
  'rgba(255,107,53,0.85)', 'rgba(233,69,96,0.85)', 'rgba(99,179,237,0.85)',
  'rgba(104,211,145,0.85)', 'rgba(246,173,85,0.85)', 'rgba(159,122,234,0.85)'
];

function isDark() { return document.body.getAttribute('data-theme') === 'dark'; }
function gridColor() { return isDark() ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'; }
function tickColor() { return isDark() ? '#aaa' : '#555'; }

export default function Dashboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef  = useRef<any>(null);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [rows, setRows] = useState<StockRow[]>(INITIAL_ROWS);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  /* Load Chart.js from CDN once */
  useEffect(() => {
    if ((window as any).Chart) return;
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
    script.onload = () => renderChart(chartType);
    document.head.appendChild(script);
  }, []);

  /* Re-render chart when type changes */
  useEffect(() => {
    if ((window as any).Chart) renderChart(chartType);
  }, [chartType]);

  function renderChart(type: ChartType) {
    const Chart = (window as any).Chart;
    if (!Chart || !canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (type === 'doughnut') {
      chartRef.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: LABELS,
          datasets: [{ data: STOCK_QTY, backgroundColor: PALETTE, borderWidth: 2, borderColor: isDark() ? '#1A1A2E' : '#fff' }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: { position: 'right', labels: { color: tickColor(), font: { family: 'Barlow', weight: '700', size: 13 }, padding: 16 } },
            tooltip: { callbacks: { label: (ctx: any) => ` ${ctx.label}: ${ctx.parsed} units` } }
          }
        }
      });
      return;
    }

    chartRef.current = new Chart(ctx, {
      type,
      data: {
        labels: LABELS,
        datasets: [
          {
            label: 'Qty in Stock', data: STOCK_QTY,
            backgroundColor: type === 'bar' ? PALETTE : 'rgba(255,107,53,0.15)',
            borderColor: 'rgba(255,107,53,0.85)', borderWidth: 2, tension: 0.4,
            fill: type === 'line', pointBackgroundColor: 'rgba(255,107,53,0.85)', pointRadius: 5
          },
          {
            label: 'Stock Value ($00s)', data: STOCK_VAL,
            backgroundColor: type === 'bar' ? 'rgba(233,69,96,0.6)' : 'rgba(233,69,96,0.1)',
            borderColor: 'rgba(233,69,96,0.85)', borderWidth: 2, tension: 0.4,
            fill: type === 'line', pointBackgroundColor: 'rgba(233,69,96,0.85)', pointRadius: 5
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { labels: { color: tickColor(), font: { family: 'Barlow', weight: '700' }, padding: 16 } }
        },
        scales: {
          x: { ticks: { color: tickColor(), font: { family: 'Barlow', weight: '600' } }, grid: { color: gridColor() } },
          y: { ticks: { color: tickColor() }, grid: { color: gridColor() }, beginAtZero: true }
        }
      }
    });
  }

  function handleDelete() {
    if (!selectedId) { alert('⚠️ Please click a row to select a stock item first.'); return; }
    const row = rows.find(r => r.id === selectedId);
    if (!row) return;
    if (window.confirm(`🗑️ Delete "${row.name}" from stock? This cannot be undone.`)) {
      setRows(prev => prev.filter(r => r.id !== selectedId));
      setSelectedId(null);
    }
  }

  const statusLabel = { in: '● In Stock', low: '● Low Stock', out: '● Out of Stock' };
  const statusClass = { in: 'status-in', low: 'status-low', out: 'status-out' };

  return (
    <>
      {/* DASH HERO */}
      <div className="dash-hero">
        <h4>Admin Panel</h4>
        <h1>Stock <span className="accent">Dashboard</span> 📦</h1>
        <p>Manage your gym inventory — view, insert, update, and delete stock records with ease.</p>
      </div>

      <main className="page">
        {/* ACTION CARDS */}
        <section>
          <h4>Quick Actions</h4>
          <h2>Manage Stock</h2>
        </section>

        <div className="action-grid">
          <a href="#stock-table" className="action-card" id="card-view">
            <div className="icon icon-view">📋</div>
            <h3>View All Stock</h3>
            <p>Browse the complete inventory list with real-time quantities and status filters.</p>
            <span className="badge">View Records</span>
          </a>
          <div className="action-card" id="card-delete" onClick={handleDelete}>
            <div className="icon icon-delete">🗑️</div>
            <h3>Delete Stock</h3>
            <p>Remove obsolete or discontinued items permanently from the inventory database.</p>
            <span className="badge">Delete Record</span>
          </div>
          <div className="action-card" id="card-update">
            <div className="icon icon-update">✏️</div>
            <h3>Update Stock</h3>
            <p>Edit quantities, prices, or details of existing stock items to keep records accurate.</p>
            <span className="badge">Edit Record</span>
          </div>
          <div className="action-card" id="card-insert">
            <div className="icon icon-insert">➕</div>
            <h3>Insert New Stock</h3>
            <p>Add a brand-new product or equipment entry directly into the inventory system.</p>
            <span className="badge">Add Record</span>
          </div>
        </div>

        {/* CHART */}
        <div className="chart-section">
          <h2>📊 Stock Overview — Graphical View</h2>
          <p>Visual representation of current inventory levels and monthly stock movement.</p>
          <div className="chart-tabs">
            {(['bar', 'line', 'doughnut'] as ChartType[]).map(t => (
              <button
                key={t}
                className={`chart-tab${chartType === t ? ' active' : ''}`}
                onClick={() => setChartType(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)} {t === 'bar' ? 'Chart' : t === 'line' ? 'Chart' : ''}
              </button>
            ))}
          </div>
          <div className="chart-wrap">
            <canvas id="stockChart" ref={canvasRef}></canvas>
          </div>
          <div className="chart-summary">
            {[['248', 'Total Items'], ['6', 'Categories'], ['12', 'Low Stock'], ['3', 'Out of Stock'], ['$18,450', 'Total Value']].map(([val, lbl]) => (
              <div className="chart-summary-item" key={lbl}>
                <span className="val">{val}</span>
                <span className="lbl">{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* STOCK TABLE */}
        <div className="recent-section" id="stock-table">
          <h2>Recent Stock Records</h2>
          <p>Latest inventory entries — click a row to select it for update or delete.</p>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Item Name</th><th>Category</th>
                  <th>Qty</th><th>Unit Price</th><th>Last Updated</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={selectedId === row.id ? 'table-row-selected' : ''}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.category}</td>
                    <td>{row.qty}</td>
                    <td>{row.price}</td>
                    <td>{row.updated}</td>
                    <td>
                      <span className={`status-badge ${statusClass[row.status]}`}>
                        {statusLabel[row.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
