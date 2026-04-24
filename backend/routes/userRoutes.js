const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");
const User = require("../models/User");


// 🔹 GET ALL USERS (ADMIN ONLY)
router.get("/", auth, role("ADMIN"), async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔹 GET SINGLE USER (ADMIN)
router.get("/:id", auth, role("ADMIN"), async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔹 UPDATE PROFILE (USER HIMSELF)
router.put("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔹 CHANGE ROLE (ADMIN ONLY)
router.put("/:id/role", auth, role("ADMIN"), async (req, res) => {
  try {
    const { role: newRole } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = newRole;
    await user.save();

    res.json({
      message: "User role updated",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔹 DELETE USER (ADMIN ONLY)
router.delete("/:id", auth, role("ADMIN"), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await user.deleteOne();

    res.json({
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;