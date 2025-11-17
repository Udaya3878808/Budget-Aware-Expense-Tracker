import express from "express";
import { verifyToken } from "../Middleware/UserMiddleware.js";
import { monthlyReport } from "../controllers/reportController.js";

const router = express.Router();

router.get("/monthly", verifyToken, monthlyReport);
export default router;
