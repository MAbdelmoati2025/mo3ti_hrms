const express = require("express");
const attendanceRoutes = require("./routes/attendance_routes"); // keep the same file name

const app = express();

// Parse JSON bodies
app.use(express.json());

// Attendance routes
app.use("/attendance", attendanceRoutes);

// Start server
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Attendance service running on port ${PORT}`));
