const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/users", auth, role("ADMIN"), adminController.getUsers);
router.get("/users/:id", auth, role("ADMIN"), adminController.getUser);
router.put("/users/:id/role", auth, role("ADMIN"), adminController.updateUserRole);
router.delete("/users/:id", auth, role("ADMIN"), adminController.deleteUser);

module.exports = router;