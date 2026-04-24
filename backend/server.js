require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

console.log("SERVER FILE IS RUNNING");


app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/subscription", require("./routes/subscriptionRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/users", require("./routes/userRoutes"));


mongoose
  .connect("mongodb://localhost:27017/Ecommerce")
  .then(() => {
    console.log("Database connected");
    app.listen(2000, () => {
      console.log("Server running on port 2000");
    });
  })
  .catch((err) => console.log(err));