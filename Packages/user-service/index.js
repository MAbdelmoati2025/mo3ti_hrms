import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cors from "cors";

const app = express();
const prisma = new PrismaClient();

const PORT = 3000;
const JWT_SECRET = "mysupersecret";
const SALT_ROUNDS = 10;

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3001", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ---------------- Helper ----------------
const handleError = (res, error, status = 500) => {
  console.error(error);
  res.status(status).json({ error: error.message || error });
};

// ---------------- User Routes ----------------

/**
 * Create user
 */
app.post("/users", async (req, res) => {
  try {
    const { email, password, role, infinityCode } = req.body;

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role, infinityCode },
    });

    res.json(user);
  } catch (error) {
    handleError(res, error);
  }
});

/**
 * Login
 */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Include employee relation
    const user = await prisma.user.findUnique({
      where: { email },
      include: { employee: true },
    });

    if (!user) {
      return handleError(res, "Invalid email or password", 401);
    }

    const isPasswordValid =
      (await bcrypt.compare(password, user.password)) ||
      password === user.password; // allow plaintext for testing

    if (!isPasswordValid) {
      return handleError(res, "Invalid email or password", 401);
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: {
        last_login: new Date(),
        login_count: user.login_count + 1,
      },
    });

    // Add infinityCode + employee info into JWT
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        infinityCode: user.infinityCode,
        employeeName: user.employee?.sr || null,
        employeePhone: user.employee?.phoneNumber || null,
        hiringDate: user.employee?.hiringDate || null,
        DoB: user.employee?.dob || null,
        netSalary: user.employee?.netSalary || null,
        location: user.employee?.location||null,
        nationalId:user.employee?.nationalId||null
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (error) {
    handleError(res, error);
  }
});

// in index.js (backend service)
app.get("/employees", async (req, res) => {
  try {
const employees = await prisma.employee.findMany({
  select: {
    id: true,
    sr: true,
    clientName: true,
    clientCode: true,
    infinityCode: true,
    arabicName: true,
    idRegion: true,
    employeeType: true,
    location: true,
    nationalId: true,
    dob: true,
    age: true,
    gender: true,
    phoneNumber: true,
    emergencyPhoneNumber: true,
    hiringDate: true,
    resignedDate: true,
    resignReasons: true,
    beRegularDate: true,
    toBeRegular: true,
    workingAgeYears: true,
    workingAgeMonths: true,
    periodForBeingRegular: true,
    laborMode: true,
    contractCompany: true,
    contractDate: true,
    termOfContract: true,
    contractExpiration: true,
    insuredBeginningDate: true,
    insuranceStatus: true,
    monthsForInsurance: true,
    insuranceNumber: true,
    insuranceSalary: true,
    email: true,
    address: true,
    city: true,
    country: true,
    religion: true,
    maritalStatus: true,
    nationality: true,
    graduateInstitution: true,
    major: true,
    graduationYear: true,
    idCopy: true,
    gradCertificateOriginal: true,
    birthCertificateCopy: true,
    militaryServiceCertificate: true,
    laborLetterOriginal: true,
    noCrimeCertificate: true,
    photosCount: true,
    uniformSize: true,
    formNo6Original: true,
    medicalCheckForm111: true,
    didMedicalCheck: true,
    medicalReportOriginal: true,
    lawyerCertificateCopy: true,
    driversLicenseCopy: true,
    testEngineerCertificate: true,
    accountantCertificate: true,
    militaryStatus: true,
    healthCertificateOB: true,
    healthCertExpiryDate: true,
    healthCertStillValid: true,
    drivingLicenseDegree: true,
    drivingLicenseExpiry: true,
    drivingLicenseStillValid: true,
    lastContractDate: true,
    lastContractTerm: true,
    lastContractExpiration: true,
    medicalInsuranceStage: true,
    delivered: true,
    medicalNumber: true,
    netSalary: true,
    employeeState:true,
    created_at: true,
    updated_at: true,
  }
});


    res.json(employees);
  } catch (error) {
    handleError(res, error);
  }
});


/**
 * Get user by ID
 */
app.get("/users/:id", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { employee: true },
    });
    res.json(user);
  } catch (error) {
    handleError(res, error);
  }
});

/**
 * Update user
 */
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

/**
 * Delete user
 */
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

// ---------------- Employee / Payroll Routes ----------------

/**
 * Get total payroll
 */
app.get("/payroll/total", async (req, res) => {
  try {
    const result = await prisma.employee.aggregate({
      _sum: { netSalary: true },
    });

    res.json({ total: result._sum.netSalary || 0 });
  } catch (error) {
    handleError(res, error);
  }
});

/**
 * Get employee count
 */
app.get("/employees/count", async (req, res) => {
  try {
    const count = await prisma.employee.count();
    res.json({ count });
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/employees/Active", async (req, res) => {
  try {
    const count = await prisma.employee.count({
      where: {
        employeeState: "Active", // only count active employees
      },
    });
    res.json({ count });
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/employees/OnLeave", async (req, res) => {
  try {
    const count = await prisma.employee.count({
      where: {
        employeeState: "OnLeave", // only count active employees
      },
    });
    res.json({ count });
  } catch (error) {
    handleError(res, error);
  }
});

// ---------------- Server ----------------
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ User service running on port ${PORT}`);
});