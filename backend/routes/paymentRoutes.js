const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/paymentController");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

//CUSTOMER PAYMENT
router.post(
    "/pay",
    auth,
    role("CUSTOMER"),
    paymentController.payOrder
);

module.exports = router;