const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Joi = require("joi");

const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate("items.productId");
    res.json(cart || { items: [] });
  } catch (err) {
    next(err);
  }
};

const addItem = async (req, res, next) => {
  try {
    const schema = Joi.object({ productId: Joi.string().required(), quantity: Joi.number().min(1).required() });
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const product = await Product.findById(req.body.productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) cart = await Cart.create({ userId: req.user._id, items: [] });

    const idx = cart.items.findIndex(item => item.productId.equals(req.body.productId));
    if (idx > -1) cart.items[idx].quantity += req.body.quantity;
    else cart.items.push({ productId: req.body.productId, quantity: req.body.quantity });

    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

const removeItem = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(item => !item.productId.equals(req.params.productId));
    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addItem, removeItem };
