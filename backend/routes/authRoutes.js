const express = require("express");
const router = express.Router();

const authController = require("../controller/authController");

// Signup
router.post("/signup", authController.signup);

// Login
router.post("/login", authController.login);

//TEST AUTH MIDDLEWARE - TEMPORARY
const { protect, authorize } = require("../middlewares/authMiddleware");

router.get(
  "/owner-only",
  protect,
  authorize("owner"),
  (req, res) => {
    console.log({
      message: "Welcome owner",
      user: req.user
    })
    res.send({
      message: "Welcome Owner",
      user: req.user
    });
  }
);

module.exports = router;

















































































































// OLD CODE

// const express = require("express");
// const router = express.Router();
/*
// // // Register
// // router.post("/register", (req, res) => {
// //   const { name, email, password, role } = req.body;

// //   res.json({
// //     message: "User registered successfully",
// //     data: { name, email, role }
// //   });
// // });

// // // Login
// // router.post("/login", (req, res) => {
// //   const { email, password } = req.body;

// //   res.json({
// //     message: "Login successful",
// //     token: "dummy-token",
// //     user: { email }
// //   });
// // });
// // import controller functions
// const { registerUser, loginUser } = require("../controllers/authController");

// // define routes
// router.post("/register", registerUser);
// router.post("/login", loginUser);

// module.exports = router;

const express = require("express");
const router = express.Router();
const passport = require("passport");

const bcrypt = require("bcryptjs");
const User = require("../models/user.model");


// =======================
// REGISTER
// =======================
router.post("/signup", async (req, res) => {
  try {
    console.log("signuyp")
    let { name, email, password, role } = req.body;

    email = email.toLowerCase().trim();

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "tenant"
    });

    res.status(201).json({
      message: "User registered",
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =======================
// LOCAL LOGIN
// =======================
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        message: info?.message || "Login failed"
      });
    }

    req.login(user, (err) => {
      if (err) return next(err);

      return res.json({
        message: "Login successful",
        user

      });
    });
  })(req, res, next);
});

*/

/*
// =======================
// GOOGLE AUTH
// =======================




router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);


// =======================
// GOOGLE CALLBACK
// =======================
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/api/auth/login",
  }),
  (req, res) => {
    res.json({
      message: "Google login successful",
      user: req.user
    });
  }
);




// =======================
// LOGOUT (Fixed)
// =======================
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    res.json({ message: "Logged out" });
  });
});


// =======================
// SESSION CHECK (VERY IMPORTANT)
// =======================
router.get("/me", (req, res) => {
  res.json({
    isAuthenticated: req.isAuthenticated ? req.isAuthenticated() : false,
    user: req.user || null
  });
});


module.exports = router;
*/