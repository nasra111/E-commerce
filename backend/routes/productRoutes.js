const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const productController = require("../controllers/productController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const checkSubscription = require("../middleware/checkSubscription");
const validateProduct = require("../middleware/validateProduct");

// IMAGE UPLOAD SETUP
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// CREATE PRODUCT
router.post(
  "/",
  auth,
  role("SELLER", "ADMIN"),
  checkSubscription,
  upload.single("image"),
  productController.createProduct
);

// GET ALL PRODUCTS
router.get("/", productController.getProducts);

// GET SINGLE PRODUCT
router.get("/:id", productController.getProduct);

// UPDATE PRODUCT
router.put(
  "/:id",
  auth,
  role("SELLER", "ADMIN"),
  checkSubscription,
  upload.single("image"),
  productController.updateProduct
);

// DELETE PRODUCT
router.delete(
  "/:id",
  auth,
  role("SELLER", "ADMIN"),
  productController.deleteProduct
);

module.exports = router;