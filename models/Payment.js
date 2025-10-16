const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  transactionId: { type: String, required: true },
  amount: Number,
  status: { type: String, enum: ["SUCCESS","FAILED"], required: true }
});

module.exports = mongoose.model("Payment", paymentSchema);
