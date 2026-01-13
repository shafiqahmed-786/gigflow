import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const GigDetails = () => {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    const fetchGig = async () => {
      const res = await api.get(`/gigs/${id}`);
      setGig(res.data);
    };
    fetchGig();
  }, [id]);

  const submitBid = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bids", {
        gigId: id,
        message,
        price,
      });
      alert("Bid submitted successfully");
      setMessage("");
      setPrice("");
    } catch (error) {
      alert("Failed to submit bid");
    }
  };

  if (!gig) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 shadow">
      <h1 className="text-2xl font-bold">{gig.title}</h1>
      <p className="mt-2 text-gray-600">{gig.description}</p>
      <p className="mt-4 font-medium">Budget: ₹{gig.budget}</p>

      <hr className="my-6" />

      <h2 className="text-xl font-semibold mb-2">Submit a Bid</h2>

      <form onSubmit={submitBid} className="space-y-4">
        <textarea
          placeholder="Your message"
          className="w-full border p-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Your price"
          className="w-full border p-2"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button className="w-full bg-blue-600 text-white py-2">
          Submit Bid
        </button>
      </form>
    </div>
  );
};

export default GigDetails;
