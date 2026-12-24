import React from 'react';

function EventList({ events, onDeleteEvent }) {
  if (!events.length) {
    return (
      <div className="card">
        <p className="empty-text">No events found.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Available Events</h3>
      <div className="event-grid">
        {events.map((event) => (
          <div key={event._id} className="event-item">
            <div className="event-header">
              <h4>{event.title}</h4>
              <span className="badge">{event.category}</span>
            </div>
            <p className="event-desc">{event.description}</p>
            <div className="event-meta">
              <span><strong>Venue:</strong> {event.venue}</span>
              <span>
                <strong>Date:</strong>{' '}
                {new Date(event.eventDate).toLocaleDateString()}
              </span>
              <span><strong>Capacity:</strong> {event.maxParticipants}</span>
            </div>
            <button
              className="btn danger"
              onClick={() => onDeleteEvent(event._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventList;