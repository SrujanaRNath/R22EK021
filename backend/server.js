const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const shortUrlRoutes = require("./routes/shortUrlRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// Routes
app.use("/", shortUrlRoutes);

// Connect DB & Start Server
connectDB();
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));