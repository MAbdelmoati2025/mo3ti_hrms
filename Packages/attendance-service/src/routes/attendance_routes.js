// src/routes/attendance_routes.js
const express = require("express");
const router = express.Router();
const { User, AttendanceEvent } = require("../models");

// POST /attendance → create a new attendance record
router.post("/", async (req, res) => {
  try {
    const { employeeId, date, status } = req.body;

    if (!employeeId || !date || !status) {
      return res.status(400).json({ error: "employeeId, date, and status are required" });
    }

    // Verify the employee exists
    const user = await User.findOne({ where: { employeeId } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Create the attendance event
    const event = await AttendanceEvent.create({ employeeId, date, status });

    res.status(201).json({
      message: "Attendance recorded successfully",
      event,
    });
  } catch (err) {
    console.error("Error creating attendance event:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET /attendance/:employeeId → fetch all attendance records for an employee
router.get("/:employeeId", async (req, res) => {
  try {
    const { employeeId } = req.params;

    // Verify the employee exists
    const user = await User.findOne({ where: { employeeId } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Fetch attendance events
    const events = await AttendanceEvent.findAll({
      where: { employeeId },
      order: [["date", "DESC"]],
    });

    res.json({
      user,
      events,
    });
  } catch (err) {
    console.error("Error fetching attendance events:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;