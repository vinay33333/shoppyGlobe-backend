require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/api", authRoutes);      // Register / Login
app.use("/", productRoutes);      // Products APIs
app.use("/cart", cartRoutes);     // Cart APIs

// Default route
app.get("/", (req, res) => {
    res.send("ShoppyGlobe Backend API is running");
});

// Error handling fallback
app.use((err, req, res, next) => {
    res.status(500).json({ message: err.message || "Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
