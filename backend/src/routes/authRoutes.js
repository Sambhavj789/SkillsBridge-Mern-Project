import express from "express";
import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/authControllers.js";

import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", asyncHandler(logout));
router.get("/me", asyncHandler(authMiddleware), asyncHandler(getMe));

export default router;
