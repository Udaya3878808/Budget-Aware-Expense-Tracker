import express from "express";
import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/userController.js";
import { verifyToken } from "../Middleware/UserMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.delete("/logout", logout);
router.get("/profile", verifyToken, getProfile);

export default router;
