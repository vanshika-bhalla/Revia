const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const authRoutes = require("./routes/auth.routes");
const dealRoutes = require("./routes/deal.routes");
const adminRoutes = require("./routes/admin.routes");
const notificationRoutes = require("./routes/notification.routes");

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((url) => url.trim());

app.use(cors({
    origin: allowedOrigins
}));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/deals", dealRoutes);
app.use("/admin", adminRoutes);
app.use("/notifications", notificationRoutes);

module.exports = app;