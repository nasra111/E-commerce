const User = require("../models/User");

const checkSubscription = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    // Allow ADMIN always
    if (user.role === "ADMIN") {
      return next();
    }

    // Only SELLER allowed to sell
    if (user.role !== "SELLER") {
      return res.status(403).json({
        message: "Access denied. Seller only"
      });
    }

    // ❌ FREE plan → blocked
    if (!user.subscription || user.subscription.plan !== "PRO") {
      return res.status(403).json({
        message: "Upgrade to PRO to access this feature"
      });
    }

    // ❌ expired subscription
    if (
      user.subscription.expiryDate &&
      new Date(user.subscription.expiryDate) < new Date()
    ) {
      return res.status(403).json({
        message: "Subscription expired"
      });
    }

    // ✅ everything ok
    next();

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = checkSubscription;