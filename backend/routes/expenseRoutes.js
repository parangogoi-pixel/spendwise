const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authMiddleware");

//
// ✅ CREATE EXPENSE (PROTECTED)
//
router.post("/", authMiddleware, async (req, res) => {
  try {
    const expense = await Expense.create({
      userId: req.user.userId,
      title: req.body.title,
      amount: req.body.amount,
      category: req.body.category
    });

    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//
// ✅ GET EXPENSES (ONLY LOGGED-IN USER)
//
router.get("/", authMiddleware, async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user.userId
    }).sort({ date: -1 });

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//
// ✅ DELETE EXPENSE (PROTECTED + OWN DATA ONLY)
//
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
