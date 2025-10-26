import express from "express";
import { assignRole } from "../controllers/adminController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/assign-role", authenticate, requireRole("admin"), assignRole);

export default router;