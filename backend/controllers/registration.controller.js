const mongoose = require('mongoose');
const Registration = require('../models/Registration');
const Event = require('../models/Event');

const registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: 'All fields are mandatory.' });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const eventExists = await Event.findById(eventId);
    if (!eventExists) {
      return res.status(404).json({ message: 'Selected event does not exist.' });
    }

    const duplicate = await Registration.findOne({
      eventId,
      $or: [
        { rollNumber: rollNumber.trim() },
        { email: email.trim().toLowerCase() },
      ],
    });

    if (duplicate) {
      return res
        .status(409)
        .json({ message: 'Student is already registered for this event.' });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    const populated = await registration.populate('eventId');
    res.status(201).json(populated);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: 'Student is already registered for this event.' });
    }
    res.status(400).json({ message: error.message });
  }
};

const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title category venue eventDate')
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerStudent, getRegistrations };