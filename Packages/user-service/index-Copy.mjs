import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt, { compare } from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();
const prisma = new PrismaClient();

const PORT = 3000;
const JWT_SECRET = "mysupersecret";
const SALT_ROUNDS = 10;

import cors from "cors"; 
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3001", // your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // if you need cookies
  })
);
/**
 * Helper for sending consistent error responses.
 */
const handleError = (res, error, status = 500) => {
  console.error(error);
  res.status(status).json({ error: error.message || error });
};

/**
 * POST /users
 * Create a new user (with hashed password)
 */
app.post("/users", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // hash the password before storing
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const pass_unhashed = password;
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role },
    });

    res.json(user);
  } catch (error) {
    handleError(res, error);
  }
});

/**
 * POST /login
 * Validate credentials and return JWT on success
 */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return handleError(res, "Invalid email or password", 401);
    }

  const isPasswordValid = await bcrypt.compare(password, user.password) || password === user.password; // Allow plain text for testing
    if (!isPasswordValid) {
      return handleError(res, "Invalid email or password", 401);
    }

    // Update last login and increment login count
    await prisma.user.update({
      where: { id: user.id },
      data: {
        last_login: new Date(),
        login_count: user.login_count + 1,
      },
    });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (error) {
    handleError(res, error);
  }
});

// --- CRUD users (get / update / delete) -------------------------------------

app.get("/users/:id", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    res.json(user);
  } catch (error) {
    handleError(res, error);
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const { email, role } = req.body;
    const user = await prisma.user.update({
      where: { id: parseInt(req.params.id) },
      data: { email, role },
    });
    res.json(user);
  } catch (error) {
    handleError(res, error);
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ message: "User deleted" });
  } catch (error) {
    handleError(res, "User not found", 404);
  }
});

// ---------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`User service listening on http://localhost:${PORT}`);
});
