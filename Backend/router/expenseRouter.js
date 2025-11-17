import express from "express";
import { verifyToken } from "../Middleware/UserMiddleware.js";
import {
  createExpense,
  listExpenses,
  updateExpense,
  deleteExpense,
} from "../controllers/exprenseControllers.js";

const router = express.Router();

router.get("/", verifyToken, listExpenses);
router.post("/", verifyToken, createExpense);
router.put("/:id", verifyToken, updateExpense);
router.delete("/:id", verifyToken, deleteExpense);

export default router;
