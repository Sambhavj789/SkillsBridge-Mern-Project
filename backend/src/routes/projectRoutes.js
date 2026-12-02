import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
} from "../controllers/projectControllers.js";
const router = express.Router();

// Create project
router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));

// Update project
router.put("/", asyncHandler(authMiddleware), asyncHandler(updateProject));

// Delete project
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));

// Get all the projects of a client
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getClientProjects),
);

// Get all projects
router.get("/", asyncHandler(getAllProjects));

export default router;
