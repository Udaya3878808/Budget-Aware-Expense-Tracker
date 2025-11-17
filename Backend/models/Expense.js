import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  amount: { type: Number, required: true, min: 0 },
  date: { type: Date, required: true },
  note: { type: String },
}, { timestamps: true });

export default mongoose.model("Expense", ExpenseSchema);
