import React, { useEffect, useMemo, useState } from 'react';
import './styles.css';
import { fetchRestaurants, fetchUsers, sendOtp, updateCommission, verifyOtp, type AdminSession } from './api.js';

type DashboardState = {
  users: Array<{ id: string; name: string; phone: string; role: string; isApproved: boolean }>;
  restaurants: Array<{ id: string; name: string; cuisine: string; commissionRate: number; isApproved: boolean }>;
};

const initialDashboardState: DashboardState = {
  users: [],
  restaurants: []
};

export default function App() {
  const [session, setSession] = useState<AdminSession | null>(() => {
    const stored = window.localStorage.getItem('swiggy-admin-session');
    return stored ? (JSON.parse(stored) as AdminSession) : null;
  });
  const [phone, setPhone] = useState('9999999999');
  const [otp, setOtp] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardState>(initialDashboardState);
  const [commissionDraft, setCommissionDraft] = useState('12');

  useEffect(() => {
    if (session) {
      window.localStorage.setItem('swiggy-admin-session', JSON.stringify(session));
    } else {
      window.localStorage.removeItem('swiggy-admin-session');
    }
  }, [session]);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    Promise.all([fetchUsers(session.token), fetchRestaurants(session.token)])
      .then(([users, restaurants]) => setDashboard({ users, restaurants }))
      .catch((error) => {
        console.error(error);
      });
  }, [session?.token]);

  const metrics = useMemo(
    () => [
      { label: 'Users', value: String(dashboard.users.length), note: 'Live API count' },
      { label: 'Restaurants', value: String(dashboard.restaurants.length), note: 'Approved + pending' },
      { label: 'Platform Cut', value: `${commissionDraft}%`, note: 'Editable commission draft' },
      { label: 'Role', value: session?.user.role ?? 'admin', note: 'Authenticated dashboard' }
    ],
    [commissionDraft, dashboard.restaurants.length, dashboard.users.length, session?.user.role]
  );

  async function handleSendOtp() {
    try {
      setLoading(true);
      const response = await sendOtp(phone);
      setDevOtp(response.otp);
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp() {
    try {
      setLoading(true);
      const nextSession = await verifyOtp(phone, otp || devOtp);
      setSession(nextSession);
    } finally {
      setLoading(false);
    }
  }

  async function handleCommissionUpdate(restaurantId: string) {
    if (!session?.token) return;
    await updateCommission(restaurantId, Number(commissionDraft), session.token);
    const restaurants = await fetchRestaurants(session.token);
    setDashboard((current) => ({ ...current, restaurants }));
  }

  if (!session) {
    return (
      <main className="login-shell">
        <section className="login-card">
          <p className="eyebrow">Platform control</p>
          <h1>Swiggy Admin</h1>
          <p className="lede">Brand-led admin console with OTP login and API-backed access.</p>

          <label className="field-label" htmlFor="phone">Phone number</label>
          <input id="phone" className="input" value={phone} onChange={(event) => setPhone(event.target.value)} />

          <label className="field-label" htmlFor="otp">OTP</label>
          <input id="otp" className="input" value={otp} onChange={(event) => setOtp(event.target.value)} placeholder={devOtp ? `Dev OTP: ${devOtp}` : 'Enter OTP'} />

          <div className="button-row">
            <button className="primary-button" onClick={handleSendOtp} disabled={loading}>{loading ? 'Sending...' : 'Send OTP'}</button>
            <button className="secondary-button" onClick={handleVerifyOtp} disabled={loading}>{loading ? 'Verifying...' : 'Verify & Login'}</button>
          </div>

          {devOtp ? <p className="hint">Development OTP: {devOtp}</p> : null}
        </section>
      </main>
    );
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Platform Control</p>
          <h1>Swiggy Admin</h1>
          <p className="sidebar-copy">Logged in as {session.user.phone}</p>
        </div>

        <nav className="nav">
          <a href="#overview">Overview</a>
          <a href="#users">Users</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#commission">Commission</a>
        </nav>

        <div className="sidebar-card">
          <span>Realtime</span>
          <strong>Mongo + Socket.IO</strong>
          <p>Live platform data is loaded from the API and persisted in MongoDB.</p>
        </div>

        <button className="logout-button" onClick={() => setSession(null)}>Logout</button>
      </aside>

      <main className="content">
        <section className="hero" id="overview">
          <div>
            <p className="eyebrow">Multi-role food delivery system</p>
            <h2>Operate customers, sellers, delivery partners, and commissions from one console.</h2>
          </div>
          <div className="hero-chip">Production dashboard</div>
        </section>

        <section className="stats-grid">
          {metrics.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
              <span>{stat.note}</span>
            </article>
          ))}
        </section>

        <section className="panel-grid" id="users">
          <article className="panel">
            <h3>Users</h3>
            <div className="table">
              {dashboard.users.slice(0, 6).map((user) => (
                <div key={user.id} className="table-row">
                  <div>
                    <strong>{user.name}</strong>
                    <p>{user.phone}</p>
                  </div>
                  <span className="pill">{user.role}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel" id="restaurants">
            <h3>Restaurants</h3>
            <div className="table">
              {dashboard.restaurants.map((restaurant) => (
                <div key={restaurant.id} className="table-row stack">
                  <div>
                    <strong>{restaurant.name}</strong>
                    <p>{restaurant.cuisine}</p>
                  </div>
                  <div className="commission-control">
                    <span>{restaurant.commissionRate}% commission</span>
                    <button className="secondary-button compact" onClick={() => handleCommissionUpdate(restaurant.id)}>Apply {commissionDraft}%</button>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="panel" id="commission">
          <h3>Commission Rules</h3>
          <div className="commission-grid">
            <label className="field-label">New commission percentage</label>
            <input className="input narrow" value={commissionDraft} onChange={(event) => setCommissionDraft(event.target.value)} />
          </div>
        </section>
      </main>
    </div>
  );
}
