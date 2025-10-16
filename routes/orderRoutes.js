const express = require("express");
const router = express.Router();
const { checkout, payOrder, getUserOrders, getOrderById } = require("../controllers/orderController");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.post("/checkout", authMiddleware, checkout);
router.post("/:id/pay", authMiddleware, payOrder);
router.get("/", authMiddleware, getUserOrders);
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;
