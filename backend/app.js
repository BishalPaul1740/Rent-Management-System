const express = require("express");
const session = require("express-session");
const cors = require("cors");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.get('/', (req, res) => {
  res.send("API Working....");
});

const authRoutes = require("./routes/authRoutes");
app.use('/api/auth', authRoutes);

const propertyRoutes = require("./routes/propertyRoutes");
app.use('/api/property', propertyRoutes);

const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment", paymentRoutes);

const rentRoutes = require("./routes/rentRoutes");
app.use("/api/rent", rentRoutes);

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

const complaintRoutes = require("./routes/complaintRoutes");
app.use("/api/complaints", complaintRoutes);

// const rentRoutes = require("./routes/rentRoutes");
// app.use("/api/rent", rentRoutes);

module.exports = app;