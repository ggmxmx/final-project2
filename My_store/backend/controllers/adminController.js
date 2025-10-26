import User from "../models/User.js";

export const assignRole = async (req, res) => {
  const { uid, role } = req.body;
  if (!uid || !["user", "admin"].includes(role))
    return res.status(400).json({ error: "Invalid role or uid" });

  const user = await User.findOneAndUpdate({ uid }, { role }, { new: true });
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json({ message: "Role updated", user });
};