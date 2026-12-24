import React, { useState } from 'react';

const initialFormState = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  eventId: '',
};

function RegistrationForm({ events, onStudentRegistered }) {
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !formData.studentName.trim() ||
      !formData.rollNumber.trim() ||
      !formData.email.trim() ||
      !formData.department.trim() ||
      !formData.eventId
    ) {
      setError('All fields are mandatory.');
      return;
    }

    try {
      setSubmitting(true);
      await onStudentRegistered(formData);
      setFormData(initialFormState);
      setSuccess('Student registered successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3>Student Registration Form</h3>
      {error && <p className="alert error">{error}</p>}
      {success && <p className="alert success">{success}</p>}

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., Aviral Dwivedi"
            required
          />
        </div>

        <div className="form-group">
          <label>Roll Number</label>
          <input
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g., 250032010XXXX"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g., CSE"
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Select Event</label>
          <select
            name="eventId"
            value={formData.eventId}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose an event --</option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.title} ({event.category}) -{' '}
                {new Date(event.eventDate).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions full-width">
          <button
            type="submit"
            className="btn primary"
            disabled={submitting || !events.length}
          >
            {submitting ? 'Registering...' : 'Register Student'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;