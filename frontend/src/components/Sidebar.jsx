import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut } from 'lucide-react';

function Sidebar({ onLogout, userName }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">Boon Tree</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Food Product Dashboard</p>
      </div>

      <nav className="sidebar-nav">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink 
          to="/products" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Package size={20} />
          <span>Products</span>
        </NavLink>
      </nav>

      <div style={{ padding: '24px', borderTop: '1px solid #e2e8f0' }}>
        <p style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 500 }}>
          Welcome, {userName}
        </p>
        <button 
          onClick={onLogout}
          className="btn btn-danger" 
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
