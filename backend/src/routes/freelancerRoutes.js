import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
} from "../controllers/freelancerControllers.js";

const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(activeFreelancer),
);
router.get("/:id", asyncHandler(getFreelancerProfile));

export default router;
