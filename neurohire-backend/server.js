// 🔥 CONFIRM THIS FILE IS RUNNING
console.log("🔥 THIS server.js FILE IS RUNNING");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");
const Company = require("./models/Company");

const app = express();

/* =========================
   MIDDLEWARE
   ========================= */
app.use(cors());               // allow React frontend
app.use(express.json());       // parse JSON body

/* =========================
   TEST ROUTE
   ========================= */
app.post("/test", (req, res) => {
  res.json({ message: "POST is working" });
});

/* =========================
   ROOT ROUTE
   ========================= */
app.get("/", (req, res) => {
  res.send("NeuroHire backend running");
});

/* =========================
   MONGODB CONNECTION
   ========================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB error:", err.message);
  });

/* =========================
   STUDENT REGISTER
   ========================= */
app.post("/student/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const student = new Student({
      email,
      password,
      isVerified: true
    });

    await student.save();

    res.status(201).json({ message: "Student registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   STUDENT LOGIN
   ========================= */
app.post("/student/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      message: "Student login successful",
      role: "student",
      email: student.email
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   COMPANY REGISTER
   ========================= */
app.post("/company/register", async (req, res) => {
  try {
    const { companyName, email, password } = req.body;

    if (!companyName || !email || !password) {
      return res.status(400).json({
        message: "Company name, email, and password required"
      });
    }

    const domain = email.split("@")[1];

    const blockedDomains = [
      "gmail.com",
      "yahoo.com",
      "outlook.com",
      "hotmail.com"
    ];

    if (blockedDomains.includes(domain)) {
      return res.status(400).json({
        message: "Personal email domains are not allowed for companies"
      });
    }

    const existing = await Company.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Company already exists" });
    }

    const company = new Company({
      companyName,
      email,
      domain,
      password,
      isVerified: true   // ✅ prototype: auto-verified
    });

    await company.save();

    res.status(201).json({
      message: "Company registered successfully",
      domain
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   COMPANY LOGIN
   ========================= */
app.post("/company/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    if (!company.isVerified) {
      return res.status(403).json({
        message: "Company not verified"
      });
    }

    if (company.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      message: "Company login successful",
      role: "company",
      companyName: company.companyName,
      domain: company.domain
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   START SERVER
   ========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
