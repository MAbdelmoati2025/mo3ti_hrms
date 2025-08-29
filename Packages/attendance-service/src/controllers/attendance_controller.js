const AttendanceEvent = require('../models/attendance_event');

// Create new attendance event
exports.createAttendanceEvent = async (req, res) => {
  try {
    const attendanceEvent = await AttendanceEvent.create(req.body);
    res.status(201).json(attendanceEvent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all attendance events
exports.getAttendanceEvents = async (req, res) => {
  try {
    const events = await AttendanceEvent.findAll();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single attendance event
exports.getAttendanceEventById = async (req, res) => {
  try {
    const event = await AttendanceEvent.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update attendance event
exports.updateAttendanceEvent = async (req, res) => {
  try {
    const event = await AttendanceEvent.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    await event.update(req.body);
    res.json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete attendance event
exports.deleteAttendanceEvent = async (req, res) => {
  try {
    const event = await AttendanceEvent.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    await event.destroy();
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
