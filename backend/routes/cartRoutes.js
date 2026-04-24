const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");
const auth = require("../middleware/auth");
const role = require("../middleware/role"); 

// CUSTOMER ONLY

router.post("/add", auth, role("CUSTOMER"), cartController.addToCart);
router.get("/", auth, role("CUSTOMER"), cartController.getCart);
router.delete("/remove", auth, role("CUSTOMER"), cartController.removeFromCart);
router.delete("/clear", auth, role("CUSTOMER"), cartController.clearCart);

module.exports = router;