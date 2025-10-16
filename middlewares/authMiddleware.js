const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, "SECRET_KEY");
    req.user = await User.findById(decoded.id);
    next();
  } catch(err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

const adminMiddleware = (req, res, next) => {
  if(req.user.role !== "ADMIN") return res.status(403).json({ message: "Forbidden" });
  next();
};

module.exports = { authMiddleware, adminMiddleware };
