const express = require("express");
const { addBook, getBooks, getBookById, updateBook, deleteBook } = require("../controllers/bookController.js");
const upload = require("../middlewares/upload.js");
const { protect, restrictTo  } = require("../middlewares/authMiddleware.js");

const router = express.Router();

router.post("/", protect,restrictTo("admin"), upload.single("cover"), addBook);
router.get("/", protect, getBooks);
router.get("/:id", protect, getBookById);
router.put("/:id", protect,restrictTo("admin"), upload.single("cover"), updateBook);
router.delete("/:id", protect,restrictTo("admin"), deleteBook);

module.exports = router;