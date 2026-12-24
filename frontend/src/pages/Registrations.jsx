import React, { useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEvents } from '../services/event.service';
import {
  createRegistration,
  getRegistrations,
} from '../services/registration.service';

function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [eventsData, registrationsData] = await Promise.all([
          getEvents(),
          getRegistrations(),
        ]);
        setEvents(eventsData);
        setRegistrations(registrationsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRegisterStudent = async (formData) => {
    const newReg = await createRegistration(formData);
    setRegistrations((prev) => [newReg, ...prev]);
  };

  if (loading) return <p className="status-text">Loading registrations...</p>;

  return (
    <section>
      <h2>Student Registration & Records</h2>
      {error && <p className="alert error">{error}</p>}

      <RegistrationForm
        events={events}
        onStudentRegistered={handleRegisterStudent}
      />

      <div className="card">
        <h3>Registered Students ({registrations.length})</h3>
        {!registrations.length ? (
          <p className="empty-text">No students registered yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Selected Event</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg._id}>
                    <td>{reg.studentName}</td>
                    <td>{reg.rollNumber}</td>
                    <td>{reg.email}</td>
                    <td>{reg.department}</td>
                    <td>{reg.eventId?.title || 'Event Removed'}</td>
                    <td>{reg.eventId?.category || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Registrations;