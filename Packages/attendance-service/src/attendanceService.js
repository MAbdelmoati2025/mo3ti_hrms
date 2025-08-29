const AttendanceEvent = require('../models/attendance_event');

class AttendanceService {
  // Create new attendance event
  async createEvent(data) {
    const event = new AttendanceEvent(data);
    return await event.save();
  }

  // Get all events for a user
  async getEventsByUser(userId) {
    return await AttendanceEvent.find({ userId });
  }

  // Get all attendance events
  async getAllEvents() {
    return await AttendanceEvent.find();
  }

  // Delete an event
  async deleteEvent(eventId) {
    return await AttendanceEvent.findByIdAndDelete(eventId);
  }
}

module.exports = new AttendanceService();
