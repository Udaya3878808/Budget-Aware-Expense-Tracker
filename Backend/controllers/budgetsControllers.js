import Budget from "../models/budgets.js";
import Category from "../models/Category.js";

export const createBudget = async (req, res) => {
  try {
    const { categoryId, month, limit } = req.body;

    if (!categoryId || !month || limit === undefined) {
      return res
        .status(400)
        .json({ message: "categoryId, month, limit required" });
    }

    const category = await Category.findOne({
      _id: categoryId,
      user: req.user.id,
    });
    if (!category)
      return res.status(404).json({ message: "Category not found" });

    const budget = new Budget({
      user: req.user.id,
      category: categoryId,
      month,
      limit,
    });

    const saved = await budget.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({
      message: "error in create budget",
      err,
    });
  }
};

export const getBudgets = async (req, res) => {
  try {
    const month = req.query.month;
    if (!month) {
      return res
        .status(400)
        .json({ message: "month query param required (YYYY-MM)" });
    }
    // categories
    const categories = await Category.find({ user: req.user.id });

    // budgets
    const budgets = await Budget.find({ user: req.user.id, month });

    const budgetMap = {};
    budgets.forEach((b) => {
      budgetMap[b.category.toString()] = { id: b._id, limit: b.limit };
    });

    const result = categories.map((cat) => ({
      categoryId: cat._id,
      name: cat.name,
      color: cat.color,
      budgetId: budgetMap[cat._id.toString()]
        ? budgetMap[cat._id.toString()].id
        : null,
      limit: budgetMap[cat._id.toString()]
        ? budgetMap[cat._id.toString()].limit
        : 0,
    }));

    res.json({ month, budgets: result });
  } catch (err) {
    res.status(400).json({
      message: "error in getting budgets",
      err,
    });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { limit } = req.body;

    if (limit === undefined) {
      return res.status(400).json({ message: "limit required" });
    }

    const updated = await Budget.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { limit },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Budget not found" });

    res.json(updated);
  } catch (err) {
    res.status(400).json({
      message: "error in updates budgets",
      err,
    });
  }
};

export const deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;

    const removed = await Budget.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!removed) return res.status(404).json({ message: "Budget not found" });

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({
      message: "error in delete budgets",
      err,
    });
  }
};
