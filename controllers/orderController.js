const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Payment = require("../models/Payment");
const mongoose = require("mongoose");

const checkout = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate("items.productId").session(session);
    if (!cart || cart.items.length === 0) throw new Error("Cart is empty");

    // Reserve stock
    for (let item of cart.items) {
      if (item.productId.stock < item.quantity) throw new Error(`Insufficient stock for ${item.productId.name}`);
      item.productId.stock -= item.quantity; // temporarily reserve
      await item.productId.save({ session });
    }

    const orderItems = cart.items.map(i => ({
      productId: i.productId._id,
      quantity: i.quantity,
      priceAtPurchase: i.productId.price
    }));

    const totalAmount = orderItems.reduce((sum, i) => sum + i.priceAtPurchase * i.quantity, 0);

    const order = await Order.create([{ userId: req.user._id, items: orderItems, totalAmount }], { session });
    await session.commitTransaction();
    session.endSession();
    res.json({ message: "Order created. Pending payment.", orderId: order[0]._id });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    next(err);
  }
};

const payOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.productId");
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.status !== "PENDING_PAYMENT") return res.status(400).json({ message: "Order already processed" });

    // Simulate payment success
    const payment = await Payment.create({
      orderId: order._id,
      transactionId: "TXN" + Date.now(),
      amount: order.totalAmount,
      status: "SUCCESS"
    });

    order.status = "PAID";
    await order.save();

    // Clear cart
    await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [] });

    // Simulate async email
    setTimeout(() => console.log(`Email sent to user ${req.user.email} for order ${order._id}`), 1000);

    res.json({ message: "Payment successful", order, payment });
  } catch (err) {
    next(err);
  }
};

const getUserOrders = async (req, res, next) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    const orders = await Order.find({ userId: req.user._id })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("items.productId");
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user._id }).populate("items.productId");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

module.exports = { checkout, payOrder, getUserOrders, getOrderById };
