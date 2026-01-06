'use client';

import { useAuth } from '@/context/AuthContext';
import { ApiClient } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function TeacherDashboard() {
    const { user, logout } = useAuth();
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            if (user) {
                try {
                    const data = await ApiClient.get(`/course/classes/teacher/${user.id}`);
                    setClasses(data);
                } catch (e) {
                    console.error('Failed to load classes');
                } finally {
                    setLoading(false);
                }
            }
        }
        loadData();
    }, [user]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container" style={{ padding: '40px 24px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Teacher Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome, {user?.name}</p>
                </div>
                <button onClick={logout} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    Logout
                </button>
            </header>

            <section>
                <h2 style={{ marginBottom: '20px' }}>Your Classes</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {classes.map((cls) => (
                        <div key={cls.id} className="card fade-in">
                            <h3 style={{ color: 'var(--primary)', marginBottom: '8px' }}>{cls.code}</h3>
                            <p style={{ fontWeight: 500 }}>{cls.course?.name || 'Loading Course...'}</p>
                            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                                <button className="btn-primary" style={{ flex: 1 }}>Start Session</button>
                                <button style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', flex: 1 }}>View Records</button>
                            </div>
                        </div>
                    ))}
                    {classes.length === 0 && <p>No classes assigned yet.</p>}
                </div>
            </section>
        </div>
    );
}
