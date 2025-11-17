import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    unique: true,
  },
  password: String,
});

const user = mongoose.model("User", userSchema);

export default user;