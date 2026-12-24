import React, { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

function Dashboard({ setActivePage }) {
  const [totalEvents, setTotalEvents] = useState(0);
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        setLoading(true);
        const [events, registrations] = await Promise.all([
          getEvents(),
          getRegistrations(),
        ]);
        setTotalEvents(events.length);
        setTotalRegistrations(registrations.length);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) return <p className="status-text">Loading dashboard...</p>;
  if (error) return <p className="alert error">{error}</p>;

  return (
    <section>
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Events</h3>
          <p className="stat-number">{totalEvents}</p>
          <button
            className="btn primary"
            onClick={() => setActivePage('events')}
          >
            Manage Events
          </button>
        </div>

        <div className="stat-card">
          <h3>Total Registrations</h3>
          <p className="stat-number">{totalRegistrations}</p>
          <button
            className="btn primary"
            onClick={() => setActivePage('registrations')}
          >
            View Registrations
          </button>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;