import Category from "../models/Category.js";


export const listCategories = async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user.id }).sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(400).json({ message: "Error in listCategories", err });
  }
};


export const createCategory = async (req, res) => {
  try {
    const category = new Category({
      user: req.user.id,
      name: req.body.name,
      color: req.body.color || "#5B21B6"
    });

    const newCategory = await category.save();
    res.status(201).json(newCategory);
  } catch (err) {
    res.status(500).json({ message: "Error in createCategory", err });
  }
};


export const updateCategory = async (req, res) => {
  try {
    const updated = await Category.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Category not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error in updateCategory", err });
  }
};


export const deleteCategory = async (req, res) => {
  try {
    const removed = await Category.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!removed) return res.status(404).json({ message: "Category not found" });

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error in deleteCategory", err });
  }
};
