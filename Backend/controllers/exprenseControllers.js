import Expense from "../models/Expense.js";
import Budget from "../models/budgets.js";
import mongoose from "mongoose";

export const createExpense = async (req, res) => {
  try {
    const { categoryId, amount, date, note } = req.body;
    if (!categoryId || amount === undefined)
      return res.status(400).json({ message: "categoryId, amount required" });

    const expenseDate = date ? new Date(date) : new Date();
    const expense = await Expense.create({
      user: req.user.id,
      category: categoryId,
      amount,
      date: expenseDate,
      note,
    });

    const monthKey = expenseDate.toISOString().slice(0, 7);

    const monthStart = new Date(`${monthKey}-01T00:00:00.000Z`);
    const nextMonth = new Date(monthStart);
    nextMonth.setMonth(monthStart.getMonth() + 1);

    const spentAgg = await Expense.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
          category: new mongoose.Types.ObjectId(categoryId),
          date: { $gte: monthStart, $lt: nextMonth },
        },
      },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const spent = (spentAgg[0] && spentAgg[0].total) || 0;

    const budget = await Budget.findOne({
      user: req.user.id,
      category: categoryId,
      month: monthKey,
    });

    const limit = budget ? budget.limit : 0;
    const withinBudget = limit === 0 ? true : spent <= limit;
    const overBy = withinBudget ? 0 : spent - limit;

    res.status(201).json({
      expense,
      month: monthKey,
      spent,
      limit,
      withinBudget,
      overBy,
    });
  } catch (err) {
    res.status(400).json({
      message: "error in expense budget",
      err,
    });
  }
};

export const listExpenses = async (req, res) => {
  try {
    const { month, from, to } = req.query;
    let filter = { user: req.user.id };
    if (month) {
      const monthStart = new Date(`${month}-01T00:00:00.000Z`);
      const next = new Date(monthStart);
      next.setMonth(monthStart.getMonth() + 1);
      filter.date = { $gte: monthStart, $lt: next };
    } else if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }

    const expenses = await Expense.find(filter)
      .sort({ date: -1 })
      .populate("category", "name color");
    res.json(expenses);
  } catch (err) {
    res.status(400).json({
      message: "error in expense budget",
      err,
    });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Expense.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    ).populate("category", "name color");
    if (!updated) return res.status(404).json({ message: "Expense not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({
      message: "error in expense budget",
      err,
    });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await Expense.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });
    if (!removed) return res.status(404).json({ message: "Expense not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({
      message: "error in expense budget",
      err,
    });
  }
};
