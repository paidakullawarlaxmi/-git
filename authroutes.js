// ADMIN ONLY ROUTE
router.get("/admin", authMiddleware, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access Denied" });
  }

  res.json({ message: "Welcome Admin!" });
});