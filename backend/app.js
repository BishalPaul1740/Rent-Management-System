const express = require("express");
const session = require("express-session");
const passport = require("passport");

require("./config/passport"); // load strategies

const app = express();

// =======================
// MIDDLEWARES (ORDER MATTERS)
// =======================
app.use(express.json());

app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());


// =======================
// ROUTES IMPORT
// =======================
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const rentRoutes = require("./routes/rentRoutes");
const complaintRoutes = require("./routes/complaintRoutes");


// =======================
// BASE ROUTE
// =======================
app.get('/', (req, res) => {
  res.send("API Working....");
});


// =======================
// ROUTES USAGE
// =======================
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/property', propertyRoutes);
app.use('/api/rent', rentRoutes);
app.use('/api/complaint', complaintRoutes);


module.exports = app;