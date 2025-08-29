import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

router.post('/event', async (req, res) => {
  const events = Array.isArray(req.body) ? req.body : [req.body]; // accept single or batch
  const results = [];

  for (const event of events) {
    try {
      console.log("📥 Processing event:", event);

      const savedEvent = await prisma.accessControllerEvent.upsert({
        where: {
          employeeNoString: parseInt(event.AccessControllerEvent.employeeNoString)
        },
        update: {}, // 👈 do nothing if duplicate
        create: {
          ipAddress: event.ipAddress,
          portNo: event.portNo,
          protocol: event.protocol,
          macAddress: event.macAddress,
          channelID: event.channelID,
          dateTime: new Date(event.dateTime),
          activePostCount: event.activePostCount,
          eventType: event.eventType,
          eventState: event.eventState,
          eventDescription: event.eventDescription,

          deviceName: event.AccessControllerEvent.deviceName,
          majorEventType: event.AccessControllerEvent.majorEventType,
          subEventType: event.AccessControllerEvent.subEventType,
          name: event.AccessControllerEvent.name,
          cardReaderKind: event.AccessControllerEvent.cardReaderKind,
          cardReaderNo: event.AccessControllerEvent.cardReaderNo,
          verifyNo: event.AccessControllerEvent.verifyNo,
          employeeNoString: parseInt(event.AccessControllerEvent.employeeNoString),
          serialNo: event.AccessControllerEvent.serialNo,
          userType: event.AccessControllerEvent.userType,
          currentVerifyMode: event.AccessControllerEvent.currentVerifyMode,
          frontSerialNo: event.AccessControllerEvent.frontSerialNo,
          attendanceStatus: event.AccessControllerEvent.attendanceStatus,
          label: event.AccessControllerEvent.label,
          statusValue: event.AccessControllerEvent.statusValue,
          mask: event.AccessControllerEvent.mask,
          purePwdVerifyEnable: event.AccessControllerEvent.purePwdVerifyEnable,
        },
      });

      console.log("✅ Saved or skipped duplicate:", savedEvent.id);
      results.push({ status: "success", id: savedEvent.id });
    } catch (err) {
      console.error("❌ Error inserting event:", err.message);
      results.push({ status: "error", message: err.message });
    }
  }

  res.json({ results });
});

export default router;
