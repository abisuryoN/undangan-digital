import { Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, PlusCircle, Settings, Home } from 'lucide-react'
import { Toaster } from 'react-hot-toast'
import './Admin.css'

export default function AdminLayout() {
  const location = useLocation()
  const path = location.pathname

  return (
    <div className="admin-layout">
      <Toaster position="top-right" />
      
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <Link to="/admin" className="sidebar-logo">
            <span style={{ fontSize: '1.5rem' }}>💍</span> WedAdmin
          </Link>
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/admin" className={`nav-item ${path === '/admin' ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link to="/admin/create" className={`nav-item ${path === '/admin/create' ? 'active' : ''}`}>
            <PlusCircle size={20} />
            Undangan Baru
          </Link>
          <div style={{ flex: 1 }} />
          <Link to="/" className="nav-item" target="_blank">
            <Home size={20} />
            Lihat Website
          </Link>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="text-sm font-medium text-gray-500">
            Content Management System
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ width: 32, height: 32, background: '#e5e7eb', borderRadius: '50%' }} />
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
