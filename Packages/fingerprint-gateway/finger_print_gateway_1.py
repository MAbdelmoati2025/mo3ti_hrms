import express from "express";
import multer from "multer";

const app = express();
const upload = multer(); // to handle multipart/form-data

// Root
app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// Event endpoint
app.post("/event", upload.none(), (req, res) => {
  console.log("📥 Content-Type:", req.headers["content-type"]);

  if (req.body.event_log) {
    try {
      // The fingerprint sends JSON inside "event_log"
      const data = JSON.parse(req.body.event_log);
      console.log("✅ Parsed JSON data:", data);

      // TODO: save data to DB with Prisma here
      res.json({ status: "received" });
    } catch (e) {
      console.error("❌ Failed to parse JSON:", e);
      return res.status(400).json({ status: "error", message: "Invalid JSON" });
    }
  } else {
    // Fallback if raw data comes
    console.log("📥 Received raw data:", req.body);
    res.json({ status: "received (raw)" });
  }
});

app.listen(8000, "0.0.0.0", () => {
  console.log("🚀 Server running on port 8000");
});
