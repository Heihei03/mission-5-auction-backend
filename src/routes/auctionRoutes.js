import { Router } from "express";
import AuctionItem from "../models/AuctionItem.js";

const router = Router();

router.get("/search", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== "string") {
      return res.status(400).json({ message: "Search query is required" });
    }

    // Use a case-insensitive regex search for title and description
    const results = await AuctionItem.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ],
    });

    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: "Error searching for auction items" });
  }
});

export default router;
