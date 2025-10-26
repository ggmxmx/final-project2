import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    const productIds = items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: productIds } });

    let total = 0;
    const orderItems = items.map((i) => {
      const p = products.find((x) => x._id.toString() === i.productId);
      if (!p) throw new Error("Product not found");
      const qty = Number(i.quantity) || 1;
      total += p.price * qty;
      return { productId: p._id, quantity: qty, priceAtPurchase: p.price };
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
  const role = req.currentUser.role;
  const filter = role === "admin" ? {} : { userUid: req.currentUser.uid };
  const orders = await Order.find(filter).sort({ createdAt: -1 });
  res.json(orders);
};