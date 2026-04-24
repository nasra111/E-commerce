const User = require("../models/User");

//UPGRADE TO PRO
exports.upgradeToPro = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const now = new Date();

    // 30 days subscription
    const expiry = new Date();
    expiry.setDate(now.getDate() + 30);

    user.subscription = {
      plan: "PRO",
      startDate: now,
      expiryDate: expiry
    };

    await user.save();

    res.json({
      message: "Upgraded to PRO successfully",
      subscription: user.subscription
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET MY SUBSCRIPTION
exports.getMySubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.json(user.subscription);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ADMIN - CHANGE USER PLAN
exports.setUserSubscription = async (req, res) => {
  try {
    const { userId, plan } = req.body;

    if (!["FREE", "PRO"].includes(plan)) {
      return res.status(400).json({
        message: "Invalid plan"
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    let expiry = null;

    if (plan === "PRO") {
      expiry = new Date();
      expiry.setDate(expiry.getDate() + 30);
    }

    user.subscription = {
      plan,
      startDate: new Date(),
      expiryDate: expiry
    };

    await user.save();

    res.json({
      message: "Subscription updated by admin",
      user
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};