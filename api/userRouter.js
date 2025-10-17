const express = require("express");
const passport = require("passport");
const router = express.Router();
const User = require("../models/user");

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const user = new User({ email, password });
    await user.save();
    res.json({ message: "success" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ message: "success", user: req.user });
});

// Logout
router.post("/logout", (req, res) => {
  req.logout(err => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Logged out" });
  });
});

// Protected route
router.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) return res.status(401).json({ message: "Not authenticated" });
  res.json({ user: req.user });
});

module.exports = router;