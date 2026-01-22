const User = require("../models/User");
const express = require("express");
const router = express.Router();
const { hashPassword } = require("../utils/auth");

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (req.user._id.toString() !== id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user._id,
      email: user.email,
      pesel: user.pesel,
      address: user.address,
      role: user.role,
      createdAt: user.createdAt,
    });
  } catch (err) {
    console.error("Get /:id error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (req.user._id.toString() !== id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const body = req.body;
    if (body.email) user.email = body.email;
    if (body.password) user.password = await hashPassword(body.password);
    if (body.pesel) user.pesel = body.pesel;
    if (body.address) {
      user.address = {
        street: body.address.street,
        city: body.address.city,
        zipCode: body.address.zipCode,
        flatNumber: body.address.flatNumber,
      };
    }
    await user.save();
    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Put /:id error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
