import Expense from "../models/Expense.js";
import Budget from "../models/budgets.js";
import Category from "../models/Category.js";
import mongoose from "mongoose";

export const monthlyReport = async (req, res, next) => {
  try {
    const month = req.query.month;
    if (!month)
      return res
        .status(400)
        .json({ message: "month query param required (YYYY-MM)" });

    const monthStart = new Date(`${month}-01T00:00:00.000Z`);
    const next = new Date(monthStart);
    next.setMonth(monthStart.getMonth() + 1);

    // aggregate spent per category
    const spentAgg = await Expense.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: monthStart, $lt: next },
        },
      },
      { $group: { _id: "$category", spent: { $sum: "$amount" } } },
    ]);

    // map spent by category id
    const spentMap = {};
    spentAgg.forEach((s) => {
      spentMap[s._id.toString()] = s.spent;
    });

    // load categories for user
    const categories = await Category.find({ user: req.user.id }).lean();

    // load budgets for month
    const budgets = await Budget.find({ user: req.user.id, month }).lean();
    const budgetMap = {};
    budgets.forEach((b) => {
      budgetMap[b.category.toString()] = b.limit;
    });

    // build report rows
    const report = categories.map((cat) => {
      const catId = cat._id.toString();
      const spent = spentMap[catId] || 0;
      const limit = budgetMap[catId] !== undefined ? budgetMap[catId] : 0;
      const remaining = limit - spent;
      return {
        categoryId: cat._id,
        name: cat.name,
        color: cat.color,
        spent,
        limit,
        remaining,
      };
    });

    res.json({ month, report });
  } catch (err) {
    res.status(400).json({
      message: "error in report budgets",
      err,
    });
  }
};
