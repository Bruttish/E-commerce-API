const express = require("express");
const router = express.Router();
const { getCart, addItem, removeItem } = require("../controllers/cartController");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, getCart);
router.post("/items", authMiddleware, addItem);
router.delete("/items/:productId", authMiddleware, removeItem);

module.exports = router;
