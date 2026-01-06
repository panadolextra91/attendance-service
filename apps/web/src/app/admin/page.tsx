'use client';

import { useAuth } from '@/context/AuthContext';

export default function AdminDashboard() {
    const { user, logout } = useAuth();

    return (
        <div className="container" style={{ padding: '40px 24px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Administration</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Master Data Management</p>
                </div>
                <button onClick={logout} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    Logout
                </button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                <div className="card fade-in">
                    <h3>Manage Users</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '12px 0' }}>Register teachers and students.</p>
                    <button className="btn-primary" style={{ width: '100%' }}>View Users</button>
                </div>
                <div className="card fade-in">
                    <h3>Courses & Semesters</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '12px 0' }}>Setup academic years and subjects.</p>
                    <button className="btn-primary" style={{ width: '100%' }}>Manage Academic</button>
                </div>
                <div className="card fade-in">
                    <h3>System Reports</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '12px 0' }}>Export attendance statistics.</p>
                    <button className="btn-primary" style={{ width: '100%' }}>View Analytics</button>
                </div>
            </div>
        </div>
    );
}
