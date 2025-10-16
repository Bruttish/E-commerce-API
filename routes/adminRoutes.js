const express = require("express");
const router = express.Router();
const { getAllOrders, updateOrderStatus } = require("../controllers/adminController");
const { authMiddleware, adminMiddleware } = require("../middlewares/authMiddleware");

router.get("/orders", authMiddleware, adminMiddleware, getAllOrders);
router.patch("/orders/:id/status", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;
