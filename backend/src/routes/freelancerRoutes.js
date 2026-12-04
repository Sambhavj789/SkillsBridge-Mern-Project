import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers,
} from "../controllers/freelancerControllers.js";

import upload from "../config/upload.js";

const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activeFreelancer),
);
router.get("/:id", asyncHandler(getFreelancerProfile));

router.get("/", asyncHandler(getAllFreelancers));

export default router;
