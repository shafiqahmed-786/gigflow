import express from "express";
import { createBid, getBidsByGig } from "../controllers/bid.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// POST /api/bids/:gigId
router.post("/:gigId", protect, createBid);

// GET /api/bids/:gigId
router.get("/:gigId", protect, getBidsByGig);

export default router;
