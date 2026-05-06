const express = require("express");
const session = require("express-session");


const app = express();
app.use(express.json());


app.get('/', (req, res) => {
  res.send("API Working....");
});

const authRoutes = require("./routes/authRoutes");
app.use('/api/auth', authRoutes);

const propertyRoutes = require("./routes/propertyRoutes");
app.use('/api/property', propertyRoutes);

module.exports = app;