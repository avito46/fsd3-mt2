const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}/events`;

export const getEvents = async (search = '') => {
  const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
  const response = await fetch(url);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to fetch events');
  }
  return response.json();
};

export const createEvent = async (eventData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to create event');
  }
  return response.json();
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to delete event');
  }
  return response.json();
};