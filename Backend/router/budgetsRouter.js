import express from "express";
import {
  createBudget,
  getBudgets,
  updateBudget,
  deleteBudget,
} from "../controllers/budgetsControllers.js";
import { verifyToken } from "../Middleware/UserMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createBudget);

router.get("/", verifyToken, getBudgets);

router.put("/:id", verifyToken, updateBudget);

router.delete("/:id", verifyToken, deleteBudget);

export default router;
