const express = require("express");
const router = express.Router();
const { addProduct, updateProduct, deleteProduct, getProducts } = require("../controllers/productController");
const { authMiddleware, adminMiddleware } = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, adminMiddleware, addProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);
router.get("/", getProducts);

module.exports = router;
