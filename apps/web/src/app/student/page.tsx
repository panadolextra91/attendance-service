'use client';

import { useAuth } from '@/context/AuthContext';
import { ApiClient } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
    const { user, logout } = useAuth();
    const [enrollments, setEnrollments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            if (user) {
                try {
                    // We might need an endpoint to get student enrollments
                    // For now, let's assume we can get them.
                    const data = await ApiClient.get(`/course/enrollments/student/${user.id}`);
                    setEnrollments(data);
                } catch (e) {
                    console.error('Failed to load enrollments');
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
                    <h1 style={{ fontSize: '2rem' }}>Student Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome, {user?.name}</p>
                </div>
                <button onClick={logout} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    Logout
                </button>
            </header>

            <section>
                <h2 style={{ marginBottom: '20px' }}>Your Enrolled Classes</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {enrollments.map((env) => (
                        <div key={env.id} className="card fade-in">
                            <h3 style={{ color: 'var(--success)', marginBottom: '8px' }}>{env.class?.code}</h3>
                            <p style={{ fontWeight: 500 }}>{env.class?.course?.name || 'Loading...'}</p>
                            <div style={{ marginTop: '20px' }}>
                                <button className="btn-primary" style={{ width: '100%' }}>Check In (Scan QR)</button>
                            </div>
                        </div>
                    ))}
                    {enrollments.length === 0 && <p>You are not enrolled in any classes yet.</p>}
                </div>
            </section>
        </div>
    );
}
