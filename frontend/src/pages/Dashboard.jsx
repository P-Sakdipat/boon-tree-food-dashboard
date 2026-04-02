import { useState, useEffect } from 'react';
import { fetchDashboard } from '../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, PackageSearch, Wallet } from 'lucide-react';

const COLORS = ['#27ae60', '#2980b9', '#f39c12', '#e74c3c', '#8e44ad'];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await fetchDashboard();
        setStats(data);
      } catch (err) {
        setError('Failed to load dashboard data. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) return <div className="card">Loading dashbaord metrics...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Business Overview</h1>
      
      <div className="dashboard-stats">
        <div className="card stat-card">
          <div className="stat-icon">
            <PackageSearch size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Products</h3>
            <p>{stats.totalProducts}</p>
          </div>
        </div>
        
        <div className="card stat-card">
          <div className="stat-icon" style={{ color: '#2980b9', backgroundColor: 'rgba(41, 128, 185, 0.1)' }}>
            <Wallet size={24} />
          </div>
          <div className="stat-info">
            <h3>Stock Value</h3>
            <p>฿{stats.totalStockValue.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="card stat-card">
          <div className="stat-icon" style={{ color: '#f39c12', backgroundColor: 'rgba(243, 156, 18, 0.1)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <h3>Expected Profit</h3>
            <p>฿{stats.expectedProfit.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Profit by Category (Bar Chart)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.profitByCategory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="profit" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Profit Distribution (Pie Chart)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.profitByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="profit"
                >
                  {stats.profitByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
