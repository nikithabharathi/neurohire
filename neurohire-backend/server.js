// 🔥 CONFIRM THIS FILE IS RUNNING
console.log("🔥 THIS server.js FILE IS RUNNING");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");
const Company = require("./models/Company");
const Internship = require("./models/Internship");

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   TEST ROUTES
========================= */
app.get("/", (req, res) => {
  res.send("NeuroHire backend running");
});

app.post("/test", (req, res) => {
  res.json({ message: "POST is working" });
});

/* =========================
   MONGODB CONNECTION
========================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err.message));

/* =========================
   SPAM CHECK (RULE BASED)
========================= */
const spamWords = [
  "pay fee", "registration fee", "whatsapp", "telegram",
  "easy money", "no interview", "limited offer",
  "click link", "transfer money", "earn fast"
];

function calculateSpamScore(text) {
  let score = 0;
  const lower = text.toLowerCase();

  spamWords.forEach(word => {
    if (lower.includes(word)) score += 15;
  });

  return Math.min(score, 100);
}

/* =========================
   STUDENT AUTH
========================= */
app.post("/student/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  const exists = await Student.findOne({ email });
  if (exists)
    return res.status(400).json({ message: "Student already exists" });

  await Student.create({ email, password, isVerified: true });
  res.json({ message: "Student registered successfully" });
});

app.post("/student/login", async (req, res) => {
  const { email, password } = req.body;

  const student = await Student.findOne({ email });
  if (!student) return res.status(404).json({ message: "Student not found" });
  if (student.password !== password)
    return res.status(401).json({ message: "Invalid password" });

  res.json({ message: "Student login successful" });
});

/* =========================
   COMPANY AUTH
========================= */
app.post("/company/register", async (req, res) => {
  const { companyName, email, password } = req.body;
  if (!companyName || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  const domain = email.split("@")[1];
  const blocked = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
  if (blocked.includes(domain))
    return res.status(400).json({ message: "Use company email" });

  const exists = await Company.findOne({ email });
  if (exists)
    return res.status(400).json({ message: "Company already exists" });

  await Company.create({
    companyName,
    email,
    domain,
    password,
    isVerified: true
  });

  res.json({ message: "Company registered successfully" });
});

app.post("/company/login", async (req, res) => {
  const { email, password } = req.body;

  const company = await Company.findOne({ email });
  if (!company) return res.status(404).json({ message: "Company not found" });
  if (company.password !== password)
    return res.status(401).json({ message: "Invalid password" });

  res.json({
    message: "Company login successful",
    companyName: company.companyName
  });
});

/* =========================
   POST INTERNSHIP (AI CHECK)
========================= */
app.post("/company/internship", async (req, res) => {
  try {
    const { title, skills, duration, location, stipend } = req.body;

    if (!title || !duration || !location || !stipend) {
      return res.status(400).json({ message: "All fields required" });
    }

    const description = `
Role: ${title}
Skills: ${skills || "Not specified"}
Duration: ${duration}
Location: ${location}
Stipend: ${stipend}
`;

    const spamScore = calculateSpamScore(description);

    if (spamScore >= 75) {
      return res.json({
        spamScore,
        message: "Internship blocked due to spam"
      });
    }

    const internship = await Internship.create({
      title,
      company: "Company",
      location,
      duration,
      stipend,
      spamScore
    });

    res.json({
      message: "Internship posted successfully",
      spamScore,
      internship
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GET INTERNSHIPS
========================= */
app.get("/internships", async (req, res) => {
  const internships = await Internship.find().sort({ createdAt: -1 });
  res.json(internships);
});

/* =========================
   SCAM DETECTOR CHAT
========================= */
app.post("/scam-check", (req, res) => {
  const { message } = req.body;
  const spamScore = calculateSpamScore(message || "");
  res.json({ spamScore });
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
