const Order = require("../models/Order");

const getAllOrders = async (req, res, next) => {
  try {
    let { page = 1, limit = 10, status } = req.query;
    const query = status ? { status } : {};
    const orders = await Order.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("items.productId");
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const validStatuses = ["SHIPPED", "DELIVERED"];
    if (!validStatuses.includes(req.body.status)) return res.status(400).json({ message: "Invalid status" });

    order.status = req.body.status;
    await order.save();
    res.json(order);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllOrders, updateOrderStatus };
