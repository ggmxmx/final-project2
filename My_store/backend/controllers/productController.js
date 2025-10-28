import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
    console.log("ass");
    
    console.log("Fetched products:", products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};

export const createProduct = async (req, res) => {
  const { title, description, price, image } = req.body;
  if (!title || !price) return res.status(400).json({ error: "Missing fields" });

  const product = await Product.create({ title, description, price, image });
  res.status(201).json(product);
};

export const deleteProduct = async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Product not found" });
  res.json({ message: "Deleted successfully" });
};