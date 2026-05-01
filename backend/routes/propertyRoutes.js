// const express = require("express");
// const router = express.Router();

// // Add property
// router.post("/", (req, res) => {
//   res.json({ message: "Property created" });
// });

// // Get all properties
// router.get("/", (req, res) => {
//   res.json({ message: "All properties" });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");

// controllers
const {
  createProperty,
  getOwnerProperties,
  getPropertyById,
  updateProperty,
  deleteProperty
} = require("../controllers/propertyController");


// CREATE PROPERTY
router.post("/", auth, createProperty);

// GET ALL OWNER PROPERTIES
router.get("/", auth, getOwnerProperties);

// GET SINGLE PROPERTY
router.get("/:id", auth, getPropertyById);

// UPDATE PROPERTY
router.put("/:id", auth, updateProperty);

// DELETE PROPERTY
router.delete("/:id", auth, deleteProperty);

console.log(typeof auth);
console.log(typeof createProperty);

module.exports = router;