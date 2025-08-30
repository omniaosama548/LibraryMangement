const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { validate } = require("../middlewares/validateMiddleware");

const { registerUser, loginUser, getMe } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
router.post("/register", [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
]
,  validate,registerUser);
router.post("/login",[
  body("email").isEmail().withMessage("Invalid email address"),
  body("password").notEmpty().withMessage("Password is required"),
]
,validate,loginUser);
router.get("/me", protect, getMe);
module.exports = router;