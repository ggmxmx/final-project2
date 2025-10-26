export const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.currentUser) return res.status(401).json({ error: "Not authenticated" });
    if (req.currentUser.role !== role)
      return res.status(403).json({ error: "Forbidden: insufficient role" });
    next();
  };
};