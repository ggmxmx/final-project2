import express from "express";
import {
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { createProduct, getProducts } from "../controllers/productController.js";
import { verifyFirebaseToken, verifyAdminRole } from "../middlewares/authMiddleware.js";


const router = express.Router();

router.get("/", getProducts); // anyone can view products

router.post("/", verifyFirebaseToken, verifyAdminRole, createProduct);
router.put("/:id", verifyFirebaseToken, verifyAdminRole, updateProduct);
router.delete("/:id", verifyFirebaseToken, verifyAdminRole, deleteProduct);

export default router;
