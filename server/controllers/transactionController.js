

const Transaction = require("../models/Transaction");

// ADD TRANSACTION
const addTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    if (!title || !amount || !type || !category) {
      return res.status(400).json({
        message: "Please provide all required fields."
      });
    }

    if (!["income", "expense"].includes(type)) {
      return res.status(400).json({
        message: "Transaction type must be income or expense."
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Amount must be greater than zero."
      });
    }

    const transaction = await Transaction.create({
      user: req.user.id,
      title,
      amount: Number(amount),
      type,
      category,
      date: date || new Date(),
      description
    });

    res.status(201).json({
      message: "Transaction added successfully!",
      transaction
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add transaction.",
      error: error.message
    });
  }
};

// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.user.id
    }).sort({ date: -1 });

    res.status(200).json({ transactions });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch transactions.",
      error: error.message
    });
  }
};

// GET DASHBOARD SUMMARY
const getDashboardSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.user.id
    });

    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((transaction) => {
      if (transaction.type === "income") {
        totalIncome += transaction.amount;
      } else {
        totalExpenses += transaction.amount;
      }
    });

    res.status(200).json({
      totalIncome,
      totalExpenses,
      totalBalance: totalIncome - totalExpenses,
      totalTransactions: transactions.length
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard summary.",
      error: error.message
    });
  }
};

// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found."
      });
    }

    res.status(200).json({
      message: "Transaction deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete transaction.",
      error: error.message
    });
  }
};

module.exports = {
  addTransaction,
  getTransactions,
  getDashboardSummary,
  deleteTransaction
};
