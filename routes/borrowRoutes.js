const express = require("express");
const { borrowBook, returnBook, getUserBorrows, getAllBorrows } = require("../controllers/borrowController");
const { protect, restrictTo } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/:BookId", protect, borrowBook);

// PATCH /borrows/return/:Id
router.patch("/return/:Id", protect, returnBook);

// GET /borrows/my
router.get("/my", protect, getUserBorrows);

// GET /borrows
router.get("/", protect, restrictTo("admin"), getAllBorrows);

module.exports = router;