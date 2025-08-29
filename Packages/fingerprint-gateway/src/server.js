// src/server.js
import express from "express";
import multer from "multer";
import { PrismaClient } from "@prisma/client";

const app = express();
const upload = multer(); // handles multipart/form-data
const prisma = new PrismaClient();

// Root
app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// Event endpoint
app.post("/event", upload.none(), async (req, res) => {
  console.log("📥 Content-Type:", req.headers["content-type"]);

  let data = null;

  // Parse JSON from event_log
  if (req.body.event_log) {
    try {
      data = JSON.parse(req.body.event_log);
      console.log("✅ Parsed JSON data:", data);
    } catch (e) {
      console.error("❌ Failed to parse JSON:", e);
      return res.status(400).json({ status: "error", message: "Invalid JSON" });
    }
  } else {
    console.log("📥 Received raw data:", req.body);
    return res.status(400).json({ status: "error", message: "No event_log found" });
  }

  // Flatten nested AccessControllerEvent
  const acEvent = data.AccessControllerEvent || {};

  try {
    // Save to DB
    const savedEvent = await prisma.accessControllerEvent.create({
      data: {
        // Top-level fields
        ipAddress: data.ipAddress ?? null,
        portNo: data.portNo ? Number(data.portNo) : null,
        protocol: data.protocol ?? null,
        macAddress: data.macAddress ?? null,
        channelID: data.channelID ? Number(data.channelID) : null,
        dateTime: data.dateTime ? new Date(data.dateTime) : null,
        activePostCount: data.activePostCount ? Number(data.activePostCount) : null,
        eventType: data.eventType ?? null,
        eventState: data.eventState ?? null,
        eventDescription: data.eventDescription ?? null,

        // Nested AccessControllerEvent fields
        deviceName: acEvent.deviceName ?? null,
        majorEventType: acEvent.majorEventType ? Number(acEvent.majorEventType) : null,
        subEventType: acEvent.subEventType ? Number(acEvent.subEventType) : null,
        name: acEvent.name ?? null,
        cardReaderKind: acEvent.cardReaderKind ? Number(acEvent.cardReaderKind) : null,
        cardReaderNo: acEvent.cardReaderNo ? Number(acEvent.cardReaderNo) : null,
        verifyNo: acEvent.verifyNo ? Number(acEvent.verifyNo) : null,

        // 🔑 employee number stored as INTEGER
        employeeNoString: acEvent.employeeNoString
          ? Number(acEvent.employeeNoString)
          : null,

        serialNo: acEvent.serialNo ? Number(acEvent.serialNo) : null,
        userType: acEvent.userType ?? null,
        currentVerifyMode: acEvent.currentVerifyMode ?? null,
        frontSerialNo: acEvent.frontSerialNo ? Number(acEvent.frontSerialNo) : null,
        attendanceStatus: acEvent.attendanceStatus ?? null,
        label: acEvent.label ?? null,
        statusValue: acEvent.statusValue ? Number(acEvent.statusValue) : null,
        mask: acEvent.mask ?? null,
        purePwdVerifyEnable:
          typeof acEvent.purePwdVerifyEnable === "boolean"
            ? acEvent.purePwdVerifyEnable
            : null,
      },
    });

    console.log("✅ Event saved to DB:", savedEvent);
    res.json({ status: "success", eventId: savedEvent.id });
  } catch (dbErr) {
    console.error("❌ DB error:", dbErr);
    res.status(500).json({ status: "error", message: "DB insert failed" });
  }
});

// Start server
app.listen(8000, "0.0.0.0", () => {
  console.log("🚀 Server running on port 8000");
});
