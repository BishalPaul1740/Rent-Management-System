// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   const token = req.header("Authorization")?.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "No token" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };
const authMiddleware = (req, res, next) => {
  console.log("AUTH MIDDLEWARE HIT");

  if (req.isAuthenticated()) {
    return next();
  }

  return res.status(401).json({
    message: "Unauthorized - Please login"
  });
};

module.exports = authMiddleware;