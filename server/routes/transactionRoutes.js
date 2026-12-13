
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addTransaction,
  getTransactions,
  getDashboardSummary,
  deleteTransaction
} = require("../controllers/transactionController");

router.post("/", authMiddleware, addTransaction);
router.get("/", authMiddleware, getTransactions);
router.get("/summary", authMiddleware, getDashboardSummary);
router.delete("/:id", authMiddleware, deleteTransaction);

module.exports = router;

