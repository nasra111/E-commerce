const express = require("express");
const router = express.Router();

const subscriptionController = require("../controllers/subscriptionController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


router.post("/upgrade", auth, subscriptionController.upgradeToPro);

router.get("/me", auth, subscriptionController.getMySubscription);


router.put("/set", auth, role("ADMIN"), subscriptionController.setUserSubscription);

module.exports = router;