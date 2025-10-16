const Product = require("../models/Product");
const Joi = require("joi");

const addProduct = async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().required(),
      price: Joi.number().required(),
      description: Joi.string().allow(""),
      stock: Joi.number().min(0).required()
    });
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};

const getProducts = async (req, res, next) => {
  try {
    let { page = 1, limit = 10, sort = "name", order = "asc", name } = req.query;
    const query = name ? { name: new RegExp(name, "i") } : {};
    const products = await Product.find(query)
      .sort({ [sort]: order === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Product.countDocuments(query);
    res.json({ total, page: Number(page), products });
  } catch (err) {
    next(err);
  }
};

module.exports = { addProduct, updateProduct, deleteProduct, getProducts };
