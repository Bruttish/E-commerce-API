# 🛍️ Advanced E-Commerce API (Node.js + MongoDB)

This is a fully functional **E-Commerce Backend API** built using **Node.js**, **Express.js**, and **MongoDB**.  
It demonstrates complex state management, transaction integrity, asynchronous processing, and robust API design.

---

## 🚀 Features

✅ **Authentication & Authorization**
- Secure JWT-based login/signup
- Role-based access (User & Admin)

✅ **Complex Order Lifecycle**
- Order status: `PENDING_PAYMENT`, `PAID`, `SHIPPED`, `DELIVERED`, `CANCELLED`
- Atomic MongoDB transactions to ensure stock consistency

✅ **Inventory Reservation**
- Reserved stock on checkout
- Auto release on payment failure or timeout

✅ **Async Job Handling**
- Mock background job for confirmation email dispatch

✅ **Robust API Design**
- Pagination, filtering & sorting for resources
- Centralized error handling & validation using **Joi**

---

## 🧱 Tech Stack

| Layer | Technology |
|--------|-------------|
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Validation | Joi |
| Auth | JWT (jsonwebtoken) |
| Async Jobs | Node Queue / Simulated background process |
| Dev Tool | Nodemon |

---

## ⚙️ Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/ecommerce-api.git
cd ecommerce-api
