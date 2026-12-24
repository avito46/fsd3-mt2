import React, { useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { createEvent, deleteEvent, getEvents } from '../services/event.service';

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadEvents = async (query = '') => {
    try {
      setLoading(true);
      setError('');
      const data = await getEvents(query);
      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents(search);
  }, [search]);

  const handleAddEvent = async (eventData) => {
    const newEvent = await createEvent(eventData);
    setEvents((prev) => [newEvent, ...prev]);
  };

  const handleDeleteEvent = async (id) => {
    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h2>Manage Events</h2>
      <EventForm onEventAdded={handleAddEvent} />

      <div className="search-bar">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events by title..."
        />
      </div>

      {error && <p className="alert error">{error}</p>}
      {loading ? (
        <p className="status-text">Loading events...</p>
      ) : (
        <EventList events={events} onDeleteEvent={handleDeleteEvent} />
      )}
    </section>
  );
}

export default Events;