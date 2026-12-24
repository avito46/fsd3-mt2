const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;

    if (!title || !description || !category || !venue || !eventDate || !maxParticipants) {
      return res.status(400).json({ message: 'All fields are mandatory.' });
    }

    const event = await Event.create({
      title,
      description,
      category,
      venue,
      eventDate,
      maxParticipants: Number(maxParticipants),
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getEvents = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? { title: { $regex: search, $options: 'i' } }
      : {};

    const events = await Event.find(filter).sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const event = await Event.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    // Clean up registrations linked to the deleted event
    await Registration.deleteMany({ eventId: id });

    res.status(200).json({ message: 'Event deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createEvent, getEvents, deleteEvent };