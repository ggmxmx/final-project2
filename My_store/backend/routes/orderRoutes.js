import express from "express";
import { createOrder, getOrders } from "../controllers/orderController.js";
import { verifyFirebaseToken, verifyAdminRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyFirebaseToken, createOrder);
router.get("/", verifyFirebaseToken, getOrders);

export default router;