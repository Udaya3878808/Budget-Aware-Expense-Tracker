import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  color: { type: String, default: "#5B21B6" }
}, { timestamps: true });

export default mongoose.model("Category", CategorySchema);
