import { Router } from "express";

const router = Router();

router.get("/search", (req, res) => {
  res.json({ message: "Search endpoint is working!" });
});

export default router;
