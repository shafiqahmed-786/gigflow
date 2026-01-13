import Bid from "../models/Bid.model.js";
import Gig from "../models/Gig.model.js";

// POST /api/bids/:gigId
export const createBid = async (req, res) => {
  try {
    const { price, message } = req.body;
    const { gigId } = req.params;

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    const bid = await Bid.create({
      gigId,
      bidderId: req.user._id,
      price,
      message,
    });

    res.status(201).json(bid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/bids/:gigId
export const getBidsByGig = async (req, res) => {
  try {
    const bids = await Bid.find({ gigId: req.params.gigId })
      .populate("bidderId", "name email")
      .sort({ createdAt: -1 });

    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
