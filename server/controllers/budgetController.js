
const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");

// ADD BUDGET
const addBudget = async (req, res) => {
  try {
    const { category, limit, month, year } = req.body;

    if (!category || limit === undefined || !month || !year) {
      return res.status(400).json({
        message: "Please provide all required fields."
      });
    }

    if (
      !Number.isFinite(Number(limit)) ||
      Number(limit) <= 0 ||
      !Number.isInteger(Number(month)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      !Number.isInteger(Number(year)) ||
      Number(year) < 2000
    ) {
      return res.status(400).json({
        message: "Please provide valid budget details."
      });
    }

    const budget = await Budget.create({
      user: req.user.id,
      category,
      limit: Number(limit),
      month: Number(month),
      year: Number(year)
    });

    return res.status(201).json({
      message: "Budget created successfully.",
      budget
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A budget already exists for this category and month."
      });
    }

    return res.status(500).json({
      message: "Failed to create budget.",
      error: error.message
    });
  }
};

// GET USER BUDGETS WITH SPENDING
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({
      user: req.user.id
    }).sort({ year: -1, month: -1 });

    const budgetsWithSpending = await Promise.all(
      budgets.map(async (budget) => {
        const startDate = new Date(budget.year, budget.month - 1, 1);
        const endDate = new Date(budget.year, budget.month, 1);

        const transactions = await Transaction.find({
          user: req.user.id,
          type: "expense",
          category: {
            $regex: `^${budget.category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
            $options: "i"
          },
          date: {
            $gte: startDate,
            $lt: endDate
          }
        });

        const spent = transactions.reduce(
          (total, transaction) => total + transaction.amount,
          0
        );

        return {
          ...budget.toObject(),
          spent,
          remaining: budget.limit - spent,
          percentage: Math.round((spent / budget.limit) * 100)
        };
      })
    );

    return res.status(200).json({
      budgets: budgetsWithSpending
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch budgets.",
      error: error.message
    });
  }
};

// DELETE BUDGET
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found."
      });
    }

    return res.status(200).json({
      message: "Budget deleted successfully."
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete budget.",
      error: error.message
    });
  }
};

module.exports = {
  addBudget,
  getBudgets,
  deleteBudget
};
