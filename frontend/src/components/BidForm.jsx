import { useState } from "react";
import axios from "../services/api";

const BidForm = ({ gigId, onBidAdded }) => {
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`/bids/${gigId}`, {
        price,
        message,
      });

      setPrice("");
      setMessage("");
      onBidAdded();
    } catch (error) {
      alert("Failed to submit bid");
    }
  };

  return (
    <form onSubmit={submitHandler} className="space-y-4 mt-6">
      <h3 className="text-lg font-semibold">Submit a Bid</h3>

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full border px-3 py-2 rounded"
        required
      />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border px-3 py-2 rounded"
        required
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Submit Bid
      </button>
    </form>
  );
};

export default BidForm;
