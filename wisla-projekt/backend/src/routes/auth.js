require("dotenv").config();

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { hashPassword, verifyPassword } = require("../utils/auth");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user || !(await verifyPassword(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
    return res.json({
      token,
      userId: user._id,
    });
  } catch (err) {
    console.error("Post /login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/register", async (req, res) => {
  try {
    // Ignore confirmPassword if present
    const { email, password, pesel, address } = req.body;
    if (!email || !password || !pesel || !address) {
      return res.status(400).json({ message: "Email, password, pesel and address are required" });
    }
    const { street, city, zipCode, flatNumber } = address;
    if (!street || !city || !zipCode || !flatNumber) {
      return res.status(400).json({ message: "All address fields are required" });
    }
    const existingUser = await User.findOne({ $or: [{ email }, { pesel }] });
    if (existingUser) {
      return res.status(409).json({ message: "Email or pesel already in use" });
    }
    // Only use required fields for new user
    const newUser = new User({
      email,
      password: await hashPassword(password),
      pesel,
      address: {
        street,
        city,
        zipCode,
        flatNumber,
      },
      createdAt: new Date(),
    });
    await newUser.save();
    return res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Post /register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/verify-token", (req, res) => {
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ message: "Token is required" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.json({ valid: true, decoded });
  } catch (err) {
    return res.status(401).json({ valid: false, message: "Invalid token" });
  }
});
module.exports = router;
