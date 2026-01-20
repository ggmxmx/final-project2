import { title } from "motion/react-client";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    console.log( items );
    
    const productIds = items.map((i) => i.productId);
    const productTitles = items.map((i) => i.title);
    const products = await Product.find({ _id: { $in: productIds } });

    let total = 0;
    const orderItems = items.map((i) => {
      const p = products.find((x) => x._id.toString() === i.productId);
      if (!p) throw new Error("Product not found");
      const qty = Number(i.quantity) || 1;
      total += p.price * qty;
      return { productId: p._id, title: p.title, quantity: qty, priceAtPurchase: p.price };
    });

    const order = await Order.create({
      userUid: req.currentUser.uid,
      items: orderItems,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



export const getOrders = async (req, res) => {
  try {
    // 🔐 Ensure user is authenticated
    if (!req.currentUser) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const { role, uid } = req.currentUser;

    // 👑 Admin sees all orders, user sees only their own
    const filter = role === "admin" ? {} : { userUid: uid };

    const orders = await Order.find(filter).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("getOrders error:", error);
    res.status(500).json({ message: error.message });
  }
};
