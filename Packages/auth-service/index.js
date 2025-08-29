const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// Hard-coded user
const hardcodedUser = {
  email: "admin@hrms.com",
  password: "123456",
};

app.post("/register", (req, res) => {
  // For now just send a success message (no DB yet)
  return res.json({ message: "registered" });
});

app.get("/register", (req, res) => {
  // For now just send a success message (no DB yet)
  return res.json({ message: "registered" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  // Simple match with hard-coded user
  if (email === hardcodedUser.email && password === hardcodedUser.password) {
    // Generate JWT token
    const token = jwt.sign({ email }, "MY_SECRET_KEY", { expiresIn: "1h" });
    return res.json({ token });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(4000, () =>
  console.log("Auth service running on http://localhost:4000")
);