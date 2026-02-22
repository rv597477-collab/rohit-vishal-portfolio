'use client';
import { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const sidebarLinks = [
  { name: 'Overview', icon: '◆' },
  { name: 'Analytics', icon: '◈' },
  { name: 'Revenue', icon: '◇' },
  { name: 'Users', icon: '◉' },
  { name: 'Settings', icon: '◎' },
];

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [kpis, setKpis] = useState({
    revenue: 124500,
    users: 8420,
    sessions: 34200,
    conversion: 3.8,
  });

  const [lineData, setLineData] = useState<number[]>([65, 59, 80, 81, 56, 55, 72, 88, 95, 78, 90, 100]);
  const [barData, setBarData] = useState<number[]>([12, 19, 8, 15, 12, 8]);

  useEffect(() => {
    const interval = setInterval(() => {
      setKpis({
        revenue: kpis.revenue + randomBetween(-500, 2000),
        users: kpis.users + randomBetween(-10, 50),
        sessions: kpis.sessions + randomBetween(-100, 500),
        conversion: Math.round((kpis.conversion + (Math.random() - 0.45) * 0.2) * 10) / 10,
      });
      setLineData(prev => [...prev.slice(1), randomBetween(60, 110)]);
      setBarData(prev => prev.map(() => randomBetween(5, 25)));
    }, 3000);

    return () => clearInterval(interval);
  }, [kpis]);

  const chartOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: 'rgba(240,244,255,0.3)', font: { family: 'IBM Plex Mono', size: 10 } } },
      y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: 'rgba(240,244,255,0.3)', font: { family: 'IBM Plex Mono', size: 10 } } },
    },
  };

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      data: lineData,
      borderColor: '#00d4ff',
      backgroundColor: 'rgba(0,212,255,0.05)',
      fill: true,
      tension: 0.4,
      pointRadius: 3,
      pointBackgroundColor: '#00d4ff',
    }],
  };

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      data: barData,
      backgroundColor: ['rgba(0,212,255,0.5)', 'rgba(124,58,237,0.5)', 'rgba(0,255,136,0.5)', 'rgba(0,212,255,0.5)', 'rgba(124,58,237,0.5)', 'rgba(0,255,136,0.5)'],
      borderRadius: 8,
    }],
  };

  const doughnutData = {
    labels: ['Direct', 'Organic', 'Referral', 'Social', 'Email'],
    datasets: [{
      data: [35, 25, 20, 12, 8],
      backgroundColor: ['#00d4ff', '#7c3aed', '#00ff88', 'rgba(0,212,255,0.3)', 'rgba(124,58,237,0.3)'],
      borderWidth: 0,
    }],
  };

  const kpiCards = [
    { label: 'Revenue', value: `$${kpis.revenue.toLocaleString()}`, change: '+12.5%', up: true },
    { label: 'Active Users', value: kpis.users.toLocaleString(), change: '+8.2%', up: true },
    { label: 'Sessions', value: kpis.sessions.toLocaleString(), change: '+15.3%', up: true },
    { label: 'Conversion', value: `${kpis.conversion}%`, change: '-0.4%', up: false },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen glass border-r border-white/5 p-6 hidden lg:block fixed top-20 left-0 bottom-0">
          <div className="mb-8">
            <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: 'Syne, sans-serif' }}>Dashboard</h3>
            <p className="text-xs text-foreground/30 mt-1">System Overview</p>
          </div>
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => setActiveTab(link.name)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-300 ${
                  activeTab === link.name
                    ? 'bg-cyan/10 text-cyan'
                    : 'text-foreground/40 hover:text-foreground hover:bg-white/5'
                }`}
              >
                <span>{link.icon}</span>
                {link.name}
              </button>
            ))}
          </nav>
          <div className="mt-8 glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
              <span className="text-xs text-green">System Online</span>
            </div>
            <p className="text-xs text-foreground/30">All services operational</p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>System Dashboard</h1>
            <p className="text-sm text-foreground/40 mt-1">Real-time metrics &bull; Auto-refreshing every 3 seconds</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            {kpiCards.map((kpi) => (
              <div key={kpi.label} className="glass glass-hover rounded-xl p-5 transition-all duration-300">
                <div className="text-xs text-foreground/30 uppercase tracking-wider mb-1">{kpi.label}</div>
                <div className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Syne, sans-serif' }}>{kpi.value}</div>
                <div className={`text-xs mt-1 ${kpi.up ? 'text-green' : 'text-red-400'}`}>
                  {kpi.change} from last month
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Revenue Trend</h3>
              <div className="h-64">
                <Line data={lineChartData} options={chartOpts} />
              </div>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Weekly Sessions</h3>
              <div className="h-64">
                <Bar data={barChartData} options={chartOpts} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Traffic Sources</h3>
              <div className="h-52 flex items-center justify-center">
                <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom' as const, labels: { color: 'rgba(240,244,255,0.5)', font: { family: 'IBM Plex Mono', size: 10 }, padding: 12 } } } }} />
              </div>
            </div>
            <div className="xl:col-span-2 glass rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { time: '2 min ago', event: 'New user signed up', type: 'info' },
                  { time: '5 min ago', event: 'Payment processed: $249.00', type: 'success' },
                  { time: '12 min ago', event: 'API rate limit reached by client #847', type: 'warning' },
                  { time: '18 min ago', event: 'Deployment v2.4.1 completed', type: 'success' },
                  { time: '25 min ago', event: 'Database backup completed', type: 'info' },
                  { time: '1 hour ago', event: 'SSL certificate renewed', type: 'info' },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center gap-4 py-2 border-b border-white/5 last:border-0">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'success' ? 'bg-green' : activity.type === 'warning' ? 'bg-yellow-400' : 'bg-cyan'
                    }`} />
                    <span className="text-xs text-foreground/30 w-20 flex-shrink-0">{activity.time}</span>
                    <span className="text-sm text-foreground/60">{activity.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
