const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


router.post("/", auth, role("CUSTOMER"), orderController.createOrder);



router.post("/pay", auth, role("CUSTOMER"), orderController.payOrder);


router.get("/my-orders", auth, role("CUSTOMER"), orderController.getMyOrders);


router.get("/seller", auth, role("SELLER"), orderController.getSellerOrders);


router.get("/", auth, role("ADMIN"), orderController.getAllOrders);


router.put(
  "/:id/status",
  auth,
  role("ADMIN", "SELLER"),
  orderController.updateStatus
);

module.exports = router;