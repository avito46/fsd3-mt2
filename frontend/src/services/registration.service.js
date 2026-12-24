const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}/registrations`;

export const getRegistrations = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to fetch registrations');
  }
  return response.json();
};

export const createRegistration = async (registrationData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registrationData),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Failed to register student');
  }
  return response.json();
};